#目標文件
GOOGLE_SERVICES_TARGET_PATH="$PWD/android/app/google-services.json"
ANDROIDMANIFEST_TARGET_PATH="$PWD/android/app/src/main/AndroidManifest.xml"
APP_ENTITLEMENTS_TARGET_PATH="$PWD/ios/App/App/App.entitlements"
ANDROIDGRADLE_TARGET_PATH="$PWD/android/gradle.properties"
# 來源文件預設吃到偉康兆豐環境
GOOGLE_SERVICES_SOURCE_PATH="$PWD/android-keystore/dev/google-services.json"
ANDROIDMANIFEST_SOURCE_PATH="$PWD/scripts/android_AndroidManifest/AndroidManifest_webcomm.xml"
APP_ENTITLEMENTS_SOURCE_PATH="$PWD/scripts/ios_app_entitlements/App_webcomm.entitlements"
ANDROIDGRADLE_SOURCE_PATH="$PWD/scripts/android_gradle/gradle_prod.properties"

MODE=""
PROJECT_PBXPROJ_PATH="$PWD/ios/App/App.xcodeproj/project.pbxproj"
CODE_SIGN_IDENTITY="iPhone Developer"
DEVELOPMENT_TEAM="TW8V44NSF9"
PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido"
PROVISIONING_PROFILE_SPECIFIER="Mega Bank FFIDO Provisioning Profile"



func() {
  MODE=""
  if [ "$#" -lt 1 ]; then
      MODE="webcomm"
  else
      MODE=${1}
  fi
  # 判斷環境更換檔案內容
  case $MODE in
      mega.sit)
          GOOGLE_SERVICES_SOURCE_PATH="$PWD/android-keystore/sit/google-services.json"
          ANDROIDMANIFEST_SOURCE_PATH="$PWD/scripts/android_AndroidManifest/AndroidManifest_sit.xml"
          APP_ENTITLEMENTS_SOURCE_PATH="$PWD/scripts/ios_app_entitlements/App_sit.entitlements"
          PROVISIONING_PROFILE_SPECIFIER="FFIDOSIT AdHoc"
          PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido.m.sit"
          DEVELOPMENT_TEAM="6U83WZNPV6"
          CODE_SIGN_IDENTITY="iPhone Distribution"
          ;;
      mega.uat)
          GOOGLE_SERVICES_SOURCE_PATH="$PWD/android-keystore/uat/google-services.json"
          ANDROIDMANIFEST_SOURCE_PATH="$PWD/scripts/android_AndroidManifest/AndroidManifest_uat.xml"
          APP_ENTITLEMENTS_SOURCE_PATH="$PWD/scripts/ios_app_entitlements/App_uat.entitlements"
          ANDROIDGRADLE_SOURCE_PATH="$PWD/scripts/android_gradle/gradle_uat.properties"
          PROVISIONING_PROFILE_SPECIFIER="FFIDOUAT AdHoc"
          PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido.m.uat"
          DEVELOPMENT_TEAM="6U83WZNPV6"
          CODE_SIGN_IDENTITY="iPhone Distribution"
          ;;
      mega.production)
          GOOGLE_SERVICES_SOURCE_PATH="$PWD/android-keystore/prod/google-services.json"
          ANDROIDMANIFEST_SOURCE_PATH="$PWD/scripts/android_AndroidManifest/AndroidManifest_pro.xml"
          APP_ENTITLEMENTS_SOURCE_PATH="$PWD/scripts/ios_app_entitlements/App_pro.entitlements"
          ANDROIDGRADLE_SOURCE_PATH="$PWD/scripts/android_gradle/gradle_prod.properties"
          PROVISIONING_PROFILE_SPECIFIER="FFIDO Dist"
          PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido.m"
          DEVELOPMENT_TEAM="6U83WZNPV6"
          CODE_SIGN_IDENTITY="iPhone Distribution"
          ;;
  esac
  if [ -f "$GOOGLE_SERVICES_SOURCE_PATH" ] || [ -f "$ANDROIDMANIFEST_SOURCE_PATH" ] || [ -f "$APP_ENTITLEMENTS_SOURCE_PATH" ]; then
      # 複製文件
      cat "$GOOGLE_SERVICES_SOURCE_PATH" > "$GOOGLE_SERVICES_TARGET_PATH"
      cat "$ANDROIDMANIFEST_SOURCE_PATH" > "$ANDROIDMANIFEST_TARGET_PATH"
      cat "$APP_ENTITLEMENTS_SOURCE_PATH" > "$APP_ENTITLEMENTS_TARGET_PATH"
      cat "$ANDROIDGRADLE_SOURCE_PATH" > "$ANDROIDGRADLE_TARGET_PATH"
      sed -i '' "s/PRODUCT_BUNDLE_IDENTIFIER = .*/PRODUCT_BUNDLE_IDENTIFIER = \"$PRODUCT_BUNDLE_IDENTIFIER\";/g" $PROJECT_PBXPROJ_PATH
      sed -i '' "s/CODE_SIGN_IDENTITY = .*/CODE_SIGN_IDENTITY = \"$CODE_SIGN_IDENTITY\";/g" $PROJECT_PBXPROJ_PATH
      sed -i '' "s/\"CODE_SIGN_IDENTITY\[sdk=iphoneos\*\]\" = .*/\"CODE_SIGN_IDENTITY[sdk=iphoneos*]\" = \"$CODE_SIGN_IDENTITY\";/g" "$PROJECT_PBXPROJ_PATH"
      sed -i '' "s/PROVISIONING_PROFILE_SPECIFIER = .*/PROVISIONING_PROFILE_SPECIFIER = \"$PROVISIONING_PROFILE_SPECIFIER\";/g" $PROJECT_PBXPROJ_PATH
      sed -i '' "s/\"PROVISIONING_PROFILE_SPECIFIER\[sdk=iphoneos\*\]\" = .*/\"PROVISIONING_PROFILE_SPECIFIER[sdk=iphoneos*]\" = \"$PROVISIONING_PROFILE_SPECIFIER\";/g" "$PROJECT_PBXPROJ_PATH"
      sed -i '' "s/DEVELOPMENT_TEAM = .*/DEVELOPMENT_TEAM = \"$DEVELOPMENT_TEAM\";/g" $PROJECT_PBXPROJ_PATH
      sed -i '' "s/\"DEVELOPMENT_TEAM\[sdk=iphoneos\*\]\" = .*/\"DEVELOPMENT_TEAM[sdk=iphoneos*]\" = \"$DEVELOPMENT_TEAM\";/g" "$PROJECT_PBXPROJ_PATH"
      echo "MODE=$MODE"
      echo "change success"
  else
      echo "change fail。"
  fi
}
func $*
