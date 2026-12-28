---
name: publicar-apk-drive
description: >-
  Compila el APK de depuración de Casa 19 (Angular + Capacitor + Gradle) y
  reemplaza in-place el archivo app-debug.apk en la carpeta casa19 de Google
  Drive. Usar cuando el usuario pida generar, compilar, actualizar, publicar o
  subir el APK de Casa 19 a Google Drive.
---

# Publicar APK de Casa 19 en Google Drive

Flujo estándar para compilar la app Android de **Casa 19** y reemplazar el APK
existente en Google Drive conservando el mismo enlace y los permisos compartidos
con Ilse.

## Datos fijos del proyecto

- **APK generado:** `android\app\build\outputs\apk\debug\app-debug.apk`
- **Carpeta en Google Drive (`casa19`):** `105Kxp_1tSVd4fxZqJv1mAZO-vwPknvJ5`
- **Archivo en Google Drive (`app-debug.apk`):** `1nV34_6d5gfsJJCctp4WPE-aIAG2hVho8`

## Pasos

Ejecutar los comandos por separado en PowerShell (no encadenar con `&&`).

### 1. Compilar la app web (Angular)

```powershell
npm run build
```

Verificar que termine sin errores.

### 2. Sincronizar assets con Android (Capacitor)

```powershell
npx cap sync android
```

> Nota: Si imprime `[info] Sync finished` y al final muestra `EPERM` intentando
> abrir `AppData\Roaming\capacitor\Config\sysconfig.json`, los assets ya se
> copiaron correctamente y se puede continuar.

### 3. Compilar el APK con Gradle

```powershell
.\android\gradlew.bat -p android assembleDebug
```

- Intentar primero en sandbox; si falla por `Access is denied` en
  `C:\Users\jseas\.gradle\...`, reintentar exactamente el mismo comando con
  `BypassSandbox: true`.
- Esperar a que termine con `BUILD SUCCESSFUL`.

### 4. Verificar el APK local

```powershell
Get-ChildItem -Path android\app\build\outputs\apk\debug\app-debug.apk | Select-Object FullName, Length, LastWriteTime
```

Confirmar que la fecha (`LastWriteTime`) corresponda a la compilación recién
ejecutada.

### 5. Reemplazar el APK en Google Drive (in-place)

Usar siempre `gdrive mutate update` (nunca borrar y volver a subir) para
mantener intactos el enlace y el acceso compartido con Ilse:

```powershell
gdrive mutate update 1nV34_6d5gfsJJCctp4WPE-aIAG2hVho8 android\app\build\outputs\apk\debug\app-debug.apk
```

- Si `gdrive` solicita permiso de seguridad, seguir el flujo de
  `ask_custom_permission` del skill `gdrive` (primero `gdrive.write({"id":"*"})`).
- Si el ID del archivo ya no existiera, listar la carpeta `105Kxp_1tSVd4fxZqJv1mAZO-vwPknvJ5`
  con `gdrive readonly ls 105Kxp_1tSVd4fxZqJv1mAZO-vwPknvJ5 --json` para ubicar
  el nuevo ID o subirlo con `gdrive mutate upload ... --parent 105Kxp_1tSVd4fxZqJv1mAZO-vwPknvJ5`.

### 6. Confirmar actualización en Drive

```powershell
gdrive readonly info 1nV34_6d5gfsJJCctp4WPE-aIAG2hVho8 --json
```

Verificar que `modifiedTime` se actualizó y reportar al usuario el tamaño del
APK y el enlace de Google Drive (`webViewLink`).
