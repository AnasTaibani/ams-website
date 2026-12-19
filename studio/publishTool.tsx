import RocketIcon from "@sanity/icons/Rocket";
import { Box, Button, Card, Stack, Text } from "@sanity/ui";
import { useState } from "react";
import { definePlugin } from "sanity";

// Vercel deploy hook, set at Studio build time from SANITY_STUDIO_DEPLOY_HOOK (.env).
const HOOK = process.env.SANITY_STUDIO_DEPLOY_HOOK;

function PublishWebsite() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const send = async () => {
    if (!HOOK) return;
    setState("sending");
    try {
      // no-cors: Vercel's hook doesn't send CORS headers; the request still triggers the build.
      await fetch(HOOK, { method: "POST", mode: "no-cors" });
      setState("sent");
    } catch {
      setState("error");
    }
  };
  return (
    <Box padding={4} paddingTop={6} style={{ maxWidth: 640, margin: "0 auto" }}>
      <Card padding={5} radius={3} shadow={1}>
        <Stack gap={4}>
          <Text size={4} weight="bold">Publish website</Text>
          <Text size={2} muted>
            After you've clicked Publish on your changes, press the button below. The live website rebuilds with your changes; it usually takes 1 to 2 minutes.
          </Text>
          <Text size={1} muted>If the site is set to update automatically, this happens on its own and you don't need this button.</Text>
          <Box>
            <Button icon={RocketIcon} tone="primary" fontSize={2} padding={4} text={state === "sending" ? "Sending…" : "Update the live website"} disabled={!HOOK || state === "sending"} onClick={send} />
          </Box>
          {state === "sent" && <Card padding={3} radius={2} tone="positive"><Text size={2}>Done. The website is rebuilding and will show your changes in about 2 minutes.</Text></Card>}
          {state === "error" && <Card padding={3} radius={2} tone="critical"><Text size={2}>That didn't go through. Check your internet connection and try again.</Text></Card>}
          {!HOOK && <Card padding={3} radius={2} tone="caution"><Text size={2}>Not set up yet: add SANITY_STUDIO_DEPLOY_HOOK to the Studio's .env file and deploy the Studio again.</Text></Card>}
        </Stack>
      </Card>
    </Box>
  );
}

export const publishWebsite = definePlugin({
  name: "publish-website",
  tools: [{ name: "publish-website", title: "Publish website", icon: RocketIcon, component: PublishWebsite }],
});
