import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { useCycleData, useToday } from "../data";
import { useSettings } from "../settings";
import {
  createInvite,
  deleteServerData,
  fetchPartnerView,
  isPartnerAvailable,
  joinInvite,
  leavePartner,
  loadOwnerShare,
  loadPartnerShare,
  ownerInviteCode,
  ownerStatus,
  PartnerError,
  stopSharing,
  uploadSnapshot,
} from "./api";
import { buildSnapshot } from "./snapshot";

/**
 * Partner özelliğinin ekran kancaları ve sahibin özetini güncel tutan eşitleme.
 */

const STATE_KEY = ["partner", "state"] as const;
const VIEW_KEY = ["partner", "view"] as const;

export interface PartnerState {
  available: boolean;
  /** Sahip: paylaşılan davet kodu (yoksa null). */
  inviteCode: string | null;
  /** Sahip: partner bağlandı mı; çevrimdışıyken bilinmez (null). */
  connected: boolean | null;
  /** Bu telefon bir partnerin döngüsünü izliyor mu. */
  following: boolean;
}

export function usePartnerState() {
  return useQuery({
    queryKey: STATE_KEY,
    staleTime: 30_000,
    queryFn: async (): Promise<PartnerState> => {
      const available = isPartnerAvailable();
      const [inviteCode, following] = await Promise.all([ownerInviteCode(), loadPartnerShare()]);
      let connected: boolean | null = null;
      if (available && inviteCode) {
        try {
          const status = await ownerStatus();
          connected = status?.connected ?? null;
          if (!status) return { available, inviteCode: null, connected: null, following: following !== null };
        } catch {
          connected = null; // çevrimdışı: durum bilinmiyor, kod yine gösterilir
        }
      }
      return { available, inviteCode, connected, following: following !== null };
    },
  });
}

export function usePartnerView(enabled: boolean) {
  return useQuery({
    queryKey: VIEW_KEY,
    enabled,
    // Sahip özeti değiştikçe yükler; partner birkaç dakikada bir bakar.
    staleTime: 60_000,
    refetchInterval: 5 * 60_000,
    retry: false,
    queryFn: fetchPartnerView,
  });
}

function usePartnerMutation<TArgs>(run: (args: TArgs) => Promise<unknown>) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: run,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["partner"] }),
  });
}

export const useCreateInvite = () => usePartnerMutation(() => createInvite());
export const useStopSharing = () => usePartnerMutation(() => stopSharing());
export const useJoinInvite = () => usePartnerMutation((text: string) => joinInvite(text));
export const useLeavePartner = () => usePartnerMutation(() => leavePartner());
export const useDeleteServerData = () => usePartnerMutation(() => deleteServerData());

/**
 * Sahibin telefonunda çalışır: kayıtlar, gün ya da paylaşım ayarı değişince
 * özeti yeniden hesaplar ve değiştiyse şifreleyip yükler. Ekranda bir şey
 * çizmez. Ağ hatası sessizce geçilir; bir sonraki değişiklikte yeniden denenir.
 */
export function PartnerSync() {
  const { data } = useCycleData();
  const today = useToday();
  const { settings } = useSettings();
  const { data: state } = usePartnerState();
  const lastUploaded = useRef<string | null>(null);
  const shareMood = settings.partnerShareMood;
  const inviteCode = state?.inviteCode ?? null;

  useEffect(() => {
    if (!data || !inviteCode || !isPartnerAvailable()) return;
    const snapshot = buildSnapshot(data.cycles, data.logs, today, shareMood);
    const serialized = JSON.stringify(snapshot) + inviteCode;
    if (serialized === lastUploaded.current) return;

    const timer = setTimeout(() => {
      loadOwnerShare()
        .then((owner) => (owner ? uploadSnapshot(snapshot) : undefined))
        .then(() => {
          lastUploaded.current = serialized;
        })
        .catch((error: unknown) => {
          if (!(error instanceof PartnerError)) console.warn(error);
        });
    }, 1500);
    return () => clearTimeout(timer);
  }, [data, today, shareMood, inviteCode]);

  return null;
}
