# Host integration contract

| Field | Value |
| --- | --- |
| Saver ID | `molten-marble` |
| Repository | `jeremykenedy/molten-marble` |
| Package | `com.jeremykenedy.moltenmarble` |
| Dream | `com.jeremykenedy.moltenmarble/.MarbleDreamService` |
| Settings | `com.jeremykenedy.moltenmarble/.SettingsActivity` |
| APK | `molten-marble.apk` |
| Checksum | `molten-marble.apk.sha256` |
| Preview | `res/drawable-nodpi/screensaver_preview.jpg` |
| Schema | `content://com.jeremykenedy.moltenmarble.settings/schema` |
| Values | `content://com.jeremykenedy.moltenmarble.settings/settings` |

Use [the 1.0.0 release](https://github.com/jeremykenedy/molten-marble/releases/tag/v1.0.0) and verify the APK against its checksum. The signing certificate SHA256 is `8945d09463c84b5c3544d3fa9cc1e55f1274e9b496742e246335a00a8ca0e99f`.

Query the provider for accepted values, then write one key at a time. Settings apply when the next preview or dream begins.

```sh
adb -s YOUR_TV_IP:5555 shell content query --uri content://com.jeremykenedy.moltenmarble.settings/schema
adb -s YOUR_TV_IP:5555 shell content update --uri content://com.jeremykenedy.moltenmarble.settings/settings --bind key:s:palette --bind value:s:jade
```

The provider exposes only visual preferences. Fire TV UI discovers the installed DreamService independently of its download catalog. For a new catalog pin, check the exact release size and digest, regenerate the preview from the reviewed scene, and verify selection, preview and Back on TV. The Toolkit registry uses the same ID, component and APK name.

The preview activity is `com.jeremykenedy.moltenmarble/.PreviewActivity`. API 23 is the minimum. The Apache-2.0 release APK has 119717 bytes. Its SHA-256 digest is `d2179122e5830901d3cb7abc1d81df52fc8ecd7940771b5d342234db858fc83f`.
