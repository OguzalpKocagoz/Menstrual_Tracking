import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Share, Switch, Text, View } from "react-native";
import { PartnerSummary } from "@/components/partner-summary";
import { Body, Button, Card, ErrorText, Field, Heading, Loading, Screen } from "@/components/ui";
import { useI18n, type Messages } from "@/i18n";
import { PartnerError } from "@/lib/partner/api";
import {
  useCreateInvite,
  useDeleteServerData,
  useJoinInvite,
  useLeavePartner,
  usePartnerState,
  usePartnerView,
  useStopSharing,
} from "@/lib/partner/hooks";
import { useSettings } from "@/lib/settings";
import { useTheme } from "@/lib/theme";

function partnerErrorText(t: Messages, error: unknown): string | null {
  if (!error) return null;
  return error instanceof PartnerError ? t.partner.errors[error.code] : t.partner.errors.unknown;
}

/**
 * Partner paylaşımı.
 *
 * Aynı telefon hem kendi döngüsünü paylaşabilir (sahip) hem de bir partnerin
 * döngüsünü izleyebilir. Davet kodu bağlantıyla gelirse (dongum://partner?code=…)
 * alan önceden doldurulur ama bağlanmak için yine onay istenir.
 */
export default function PartnerScreen() {
  const { t } = useI18n();
  const { palette } = useTheme();
  const params = useLocalSearchParams<{ code?: string }>();
  const { settings, setPartnerShareMood } = useSettings();
  const state = usePartnerState();
  const view = usePartnerView(state.data?.following === true);
  const createInvite = useCreateInvite();
  const stopSharing = useStopSharing();
  const joinInvite = useJoinInvite();
  const leave = useLeavePartner();
  const deleteServer = useDeleteServerData();
  const [code, setCode] = useState(typeof params.code === "string" ? params.code : "");

  if (state.isLoading || !state.data) return <Loading />;
  const { available, inviteCode, connected, following } = state.data;

  if (!available) {
    return (
      <Screen edges={[]}>
        <Card>
          <Heading>{t.partner.title}</Heading>
          <Body>{t.partner.intro}</Body>
          <Body muted>{t.partner.unavailable}</Body>
        </Card>
      </Screen>
    );
  }

  const confirm = (title: string, body: string, run: () => void) =>
    Alert.alert(title, body, [
      { text: t.common.cancel, style: "cancel" },
      { text: t.common.yes, style: "destructive", onPress: run },
    ]);

  const sendInvite = (value: string) => {
    void Share.share({ message: t.partner.inviteMessage(value) });
  };

  return (
    <Screen edges={[]}>
      <Card>
        <Body>{t.partner.intro}</Body>
        <Heading>{t.partner.privacyTitle}</Heading>
        <Body muted>{t.partner.privacyBody}</Body>
      </Card>

      {/* ── Kendi döngümü paylaş ── */}
      <Card>
        <Heading>{t.partner.ownerTitle}</Heading>
        {inviteCode ? (
          <>
            <Body>
              {connected === true ? t.partner.connected : connected === false ? t.partner.waiting : t.partner.statusUnknown}
            </Body>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Text style={{ color: palette.text, flex: 1, fontSize: 15 }}>{t.partner.shareMood}</Text>
              <Switch
                value={settings.partnerShareMood}
                onValueChange={setPartnerShareMood}
                trackColor={{ true: palette.brand, false: palette.border }}
                accessibilityLabel={t.partner.shareMood}
              />
            </View>
            {connected !== true && <Button label={t.partner.sendInvite} onPress={() => sendInvite(inviteCode)} />}
            {connected !== true && <Body muted>{t.partner.inviteHint}</Body>}
            <Button
              variant="secondary"
              label={t.partner.newInvite}
              loading={createInvite.isPending}
              onPress={() => createInvite.mutate(undefined, { onSuccess: (value) => sendInvite(value as string) })}
            />
            <Button
              variant="danger"
              label={t.partner.stop}
              loading={stopSharing.isPending}
              onPress={() => confirm(t.partner.stopTitle, t.partner.stopBody, () => stopSharing.mutate(undefined))}
            />
          </>
        ) : (
          <Button
            label={t.partner.invite}
            loading={createInvite.isPending}
            onPress={() => createInvite.mutate(undefined, { onSuccess: (value) => sendInvite(value as string) })}
          />
        )}
        <ErrorText message={partnerErrorText(t, createInvite.error ?? stopSharing.error)} />
      </Card>

      {/* ── Partnerimin döngüsü ── */}
      <Card>
        <Heading>{t.partner.followTitle}</Heading>
        {following ? (
          <>
            {view.isLoading ? <Loading /> : view.data ? <PartnerSummary view={view.data} /> : null}
            <ErrorText message={partnerErrorText(t, view.error)} />
            <Button
              variant="secondary"
              label={t.partner.leave}
              loading={leave.isPending}
              onPress={() => confirm(t.partner.leaveTitle, t.partner.leaveBody, () => leave.mutate(undefined))}
            />
          </>
        ) : (
          <>
            <Body muted>{t.partner.joinPrompt}</Body>
            <Field
              label={t.partner.codeLabel}
              value={code}
              onChangeText={setCode}
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="DGM1.…"
            />
            <Button
              label={t.partner.join}
              loading={joinInvite.isPending}
              disabled={code.trim().length === 0}
              onPress={() => joinInvite.mutate(code, { onSuccess: () => setCode("") })}
            />
            <ErrorText message={partnerErrorText(t, joinInvite.error)} />
          </>
        )}
      </Card>

      {/* ── Sunucudaki veriler ── */}
      <Card>
        <Heading>{t.partner.serverTitle}</Heading>
        <Body muted>{t.partner.serverBody}</Body>
        <Button
          variant="danger"
          label={t.partner.deleteServer}
          loading={deleteServer.isPending}
          onPress={() => confirm(t.partner.deleteServerTitle, t.partner.deleteServerBody, () => deleteServer.mutate(undefined))}
        />
        <ErrorText message={partnerErrorText(t, deleteServer.error)} />
      </Card>
    </Screen>
  );
}
