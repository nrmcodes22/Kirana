
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";

export default function VoiceScreen() {
  const { type, language } = useLocalSearchParams<{
    type?: string;
    language?: string;
  }>();

  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [audioUri, setAudioUri] = useState<string | null>(null);

  const finalTranscript = useRef("");
  const pendingFinish = useRef(false);
  const audioUriRef = useRef<string | null>(null);

  const isHindi = language === "";

  // Recognition started
  useSpeechRecognitionEvent("start", () => {
    setIsRecording(true);
    setErrorMessage("");
  });

  // Receive recognized words
  useSpeechRecognitionEvent("result", (event) => {
    const recognizedText =
      event.results?.[0]?.transcript ?? "";

    if (!recognizedText) return;

    if (event.isFinal) {
      finalTranscript.current = [
        finalTranscript.current,
        recognizedText,
      ]
        .filter(Boolean)
        .join(" ");

      setTranscript(finalTranscript.current);
    } else {
      setTranscript(
        [finalTranscript.current, recognizedText]
          .filter(Boolean)
          .join(" ")
      );
    }
  });

  // Save the final audio file location
  useSpeechRecognitionEvent("audioend", (event) => {
    if (event.uri) {
      audioUriRef.current = event.uri;
      setAudioUri(event.uri);
    }
  });

  // Handle recognition errors
  useSpeechRecognitionEvent("error", (event) => {
    if (event.error === "aborted" && pendingFinish.current) {
      return;
    }

    setErrorMessage(
      event.message || `Speech recognition error: ${event.error}`
    );
  });

  // Recognition has completely stopped
  useSpeechRecognitionEvent("end", () => {
    setIsRecording(false);

    if (pendingFinish.current) {
      pendingFinish.current = false;

      router.replace({
        pathname: "/record/review",
        params: {
          type: String(type || "SALE"),
          language: String(language || "Hindi"),
          rawText: finalTranscript.current,
          audioUri: audioUriRef.current || "",
        },
      });
    }
  });

  const startRecording = async () => {
    try {
      setErrorMessage("");
      setTranscript("");
      setAudioUri(null);

      finalTranscript.current = "";
      audioUriRef.current = null;
      pendingFinish.current = false;

      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setErrorMessage(
          "Microphone permission is required to record your bill."
        );
        return;
      }

      if (!ExpoSpeechRecognitionModule.isRecognitionAvailable()) {
        setErrorMessage(
          "Speech recognition is unavailable. Enable a speech recognition service on this device and try again."
        );
        return;
      }

      const canSaveAudio = ExpoSpeechRecognitionModule.supportsRecording();
      if (!canSaveAudio) {
        setErrorMessage(
          "Speech recognition works on this device, but saving an audio clip requires iOS or Android 13+. Your spoken words will still be transcribed."
        );
      }

      ExpoSpeechRecognitionModule.start({
        lang: isHindi ? "hi-IN" : "en-IN",
        interimResults: true,
        continuous: true,
        maxAlternatives: 1,

        // Save the original audio locally when supported.
        recordingOptions: canSaveAudio ? { persist: true } : undefined,
      });
    } catch (error) {
      setErrorMessage("Could not start recording. Please try again.");
      console.error(error);
    }
  };

  const finishRecording = () => {
    if (!isRecording) return;

    pendingFinish.current = true;
    ExpoSpeechRecognitionModule.stop();
  };

  // Start listening when the screen opens
  useEffect(() => {
    startRecording();

    return () => {
      pendingFinish.current = false;
      ExpoSpeechRecognitionModule.abort();
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Pressable
        style={styles.backButton}
        onPress={() => {
          pendingFinish.current = false;
          ExpoSpeechRecognitionModule.abort();
          router.back();
        }}
      >
        <Ionicons name="arrow-back" size={23} color="#173F2A" />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.top}>
          <Text style={styles.eyebrow}>JAGANNATH STORES</Text>

          <Text style={styles.title}>
            {isHindi ? "अपने सामान बोलें" : "Speak your items"}
          </Text>

          <Text style={styles.subtitle}>
            {isHindi
              ? "सामान का नाम और उसकी मात्रा एक-एक करके बोलें।"
              : "Speak all the items and their quantities one by one."}
          </Text>
        </View>

        <View style={styles.recordingArea}>
          <View style={styles.outerCircle}>
            <View style={styles.middleCircle}>
              <View style={styles.innerCircle}>
                <Ionicons name="mic" size={55} color="white" />
              </View>
            </View>
          </View>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.liveDot,
                { backgroundColor: isRecording ? "#D94B42" : "#849087" },
              ]}
            />

            <Text style={styles.statusText}>
              {isRecording ? "Listening..." : "Not recording"}
            </Text>
          </View>

          <Text style={styles.instruction}>
            Example: 5 kg rice, 2 packets sugar, 3 soaps.
          </Text>
        </View>

        {/* Live transcription */}
        <View style={styles.transcriptBox}>
          <Text style={styles.transcriptTitle}>
            Recognized words
          </Text>

          <ScrollView style={{ maxHeight: 120 }}>
            <Text style={styles.transcriptText}>
              {transcript || "Your spoken words will appear here..."}
            </Text>
          </ScrollView>
        </View>

        {errorMessage ? (
          <Text style={{ color: "#C0392B", marginTop: 12 }}>
            {errorMessage}
          </Text>
        ) : null}

        <View style={styles.bottom}>
          <Text style={styles.helper}>
            When you have finished speaking, press the button below.
          </Text>

          <Pressable
            style={[
              styles.doneButton,
              !isRecording && { opacity: 0.5 },
            ]}
            onPress={finishRecording}
            disabled={!isRecording}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={25}
              color="white"
            />
            <Text style={styles.doneText}>Done Talking</Text>
          </Pressable>

          <Text style={styles.footer}>
            You can review and correct all items next.
          </Text>
        </View>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F2",
  },
  backButton: {
    marginTop: 55,
    marginLeft: 22,
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "space-between",
    paddingBottom: 35,
  },
  top: {
    alignItems: "center",
    marginTop: 25,
  },
  eyebrow: {
    color: "#245C3A",
    fontWeight: "800",
    fontSize: 11,
    letterSpacing: 2,
  },
  title: {
    color: "#173F2A",
    fontSize: 29,
    fontWeight: "800",
    marginTop: 15,
    textAlign: "center",
  },
  subtitle: {
    color: "#829087",
    fontSize: 14,
    marginTop: 10,
    textAlign: "center",
    lineHeight: 21,
  },
  recordingArea: {
    alignItems: "center",
  },
  outerCircle: {
    width: 235,
    height: 235,
    borderRadius: 118,
    backgroundColor: "#DDEBDD",
    justifyContent: "center",
    alignItems: "center",
  },
  middleCircle: {
    width: 185,
    height: 185,
    borderRadius: 93,
    backgroundColor: "#C5DEC9",
    justifyContent: "center",
    alignItems: "center",
  },
  innerCircle: {
    width: 125,
    height: 125,
    borderRadius: 63,
    backgroundColor: "#245C3A",
    justifyContent: "center",
    alignItems: "center",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 28,
    gap: 9,
  },
  liveDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#D94C42",
  },
  statusText: {
    fontSize: 16,
    color: "#245C3A",
    fontWeight: "700",
  },
  instruction: {
    color: "#829087",
    textAlign: "center",
    fontSize: 13,
    marginTop: 13,
  },
  bottom: {
    alignItems: "center",
  },
  helper: {
    textAlign: "center",
    color: "#829087",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 18,
  },
  doneButton: {
    backgroundColor: "#245C3A",
    borderRadius: 17,
    width: "100%",
    paddingVertical: 19,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  doneText: {
    color: "white",
    fontSize: 18,
    fontWeight: "800",
  },
  footer: {
    color: "#9AA39B",
    fontSize: 12,
    marginTop: 16,
  },
  transcriptBox: {
  backgroundColor: "#FFFFFF",
  borderRadius: 16,
  padding: 16,
  marginTop: 20,
  borderWidth: 1,
  borderColor: "#E8ECE5",
},
transcriptTitle: {
  fontSize: 14,
  fontWeight: "700",
  color: "#173F2A",
  marginBottom: 10,
},
transcriptText: {
  fontSize: 15,
  lineHeight: 23,
  color: "#24352A",
},
});
