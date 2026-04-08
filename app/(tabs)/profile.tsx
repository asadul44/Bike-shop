import React, { useState } from "react";
import { StyleSheet, TextInput } from "react-native";

import { AppText } from "@/components/ui/AppText";
import { Box } from "@/components/ui/Box";
import { Screen } from "@/components/ui/Screen";
import { useTheme } from "@/providers/ThemeProvider";

export default function ProfileScreen() {
  const { theme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Screen scroll={false}>
      <Box padding="lg">
        <AppText variant="heading1" style={{ marginBottom: 16 }}>
          {isLoggedIn ? "Profile" : "Login"}
        </AppText>

        {isLoggedIn ? (
          <Box radius="lg" padding="lg" backgroundColorToken="surfaceAlt">
            <AppText variant="subtitle" style={{ marginBottom: 4 }}>
              Welcome back
            </AppText>
            <AppText variant="body" colorToken="textSecondary">
              {email || "user@example.com"}
            </AppText>
            <Box marginTop="lg">
              <AppText
                variant="button"
                colorToken="danger"
                onPress={() => setIsLoggedIn(false)}
              >
                Log out
              </AppText>
            </Box>
          </Box>
        ) : (
          <Box radius="lg" padding="lg" backgroundColorToken="surfaceAlt">
            <AppText variant="subtitle" style={{ marginBottom: 8 }}>
              Sign in to continue
            </AppText>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor={theme.colors.textSecondary as string}
              style={[
                styles.input,
                {
                  borderColor: theme.colors.borderSubtle,
                  color: theme.colors.text,
                },
              ]}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={theme.colors.textSecondary as string}
              style={[
                styles.input,
                {
                  borderColor: theme.colors.borderSubtle,
                  color: theme.colors.text,
                },
              ]}
              secureTextEntry
            />

            <Box marginTop="lg">
              <AppText
                variant="button"
                colorToken="primary"
                onPress={() => setIsLoggedIn(true)}
              >
                Login
              </AppText>
            </Box>
          </Box>
        )}
      </Box>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
  },
});


