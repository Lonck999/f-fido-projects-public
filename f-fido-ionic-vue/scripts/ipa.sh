# 日期
DATE="$(date +%Y%m%d%H%M)"
DATE_FORMAT="$(date +%Y-%m-%d\ %H:%M)"
bundleShortVersion="1.0"
ROOT_PATH="ios"

# 工程名/Target/Schema
APP_NAME="App"
WORKSPACE="${ROOT_PATH}/App/${APP_NAME}.xcworkspace" 
CONFIGURATION_TYPE="Debug"

# output path
OUTPUT_PATH="ipa_output"

# exportOptionsPlist
EXPORT_OPTIONS_PLIST="scripts/ios_ExportOptions/ExportOptions_webcomm.plist"

# archive
ARCHIVE_PATH="${OUTPUT_PATH}/${APP_NAME}_V${bundleShortVersion}_${DATE}"
ARCHIVE_FILE_PATH="${ARCHIVE_PATH}.xcarchive"

# params
MODE=""
PROJECT_PBXPROJ_PATH="$PWD/ios/App/App.xcodeproj/project.pbxproj"
CODE_SIGN_IDENTITY="iPhone Developer"
DEVELOPMENT_TEAM="TW8V44NSF9"
PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido"
PROVISIONING_PROFILE_SPECIFIER="Mega Bank FFIDO Provisioning Profile"

# 執行

# step 1: build ipa command

func() {
    if [ "$#" -lt 1 ]; then
        MODE="webcomm"
    else
        MODE=${1}
        # 判斷環境
        case $MODE in
            mega.sit)
                CONFIGURATION_TYPE="AdHoc"
                EXPORT_OPTIONS_PLIST="scripts/ios_ExportOptions/ExportOptions_sit.plist"
                PROVISIONING_PROFILE_SPECIFIER="FFIDOSIT AdHoc"
                PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido.m.sit"
                DEVELOPMENT_TEAM="6U83WZNPV6"
                CODE_SIGN_IDENTITY="iPhone Distribution"
                ;;
            mega.uat)
                CONFIGURATION_TYPE="AdHoc"
                EXPORT_OPTIONS_PLIST="scripts/ios_ExportOptions/ExportOptions_uat.plist"
                PROVISIONING_PROFILE_SPECIFIER="FFIDOUAT AdHoc"
                PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido.m.uat"
                DEVELOPMENT_TEAM="6U83WZNPV6"
                CODE_SIGN_IDENTITY="iPhone Distribution"
                ;;
            mega.production)
                CONFIGURATION_TYPE="AdHoc" # App Store
                EXPORT_OPTIONS_PLIST="scripts/ios_ExportOptions/ExportOptions_pro.plist"
                PROVISIONING_PROFILE_SPECIFIER="FFIDO AdHoc"
                PRODUCT_BUNDLE_IDENTIFIER="tw.com.megabank.ffido.m"
                DEVELOPMENT_TEAM="6U83WZNPV6"
                CODE_SIGN_IDENTITY="iPhone Distribution"
                ;;
        esac
    fi
    # 模式有 mega.sit mega.uat mega.producion webcomm
    echo "MODE = ${MODE}"
    echo "CODE_SIGN_IDENTITY = ${CODE_SIGN_IDENTITY}"
    echo "DEVELOPMENT_TEAM = ${DEVELOPMENT_TEAM}"
    echo "PRODUCT_BUNDLE_IDENTIFIER = ${PRODUCT_BUNDLE_IDENTIFIER}"
    echo "PROVISIONING_PROFILE_SPECIFIER = ${PROVISIONING_PROFILE_SPECIFIER}"
    # 先刪除資料夾內容
    find ipa_output -mindepth 1 -delete
    # 指定build mode
    npm run build-${MODE}
    # sync 專案
    npx cap sync
    # 移動到App資料夾下重新pod install 不然pods的targets會跳XXXX.framework does not support provisioning profiles.
    cd ios/App
    pod install

    # 替换 project.pbxproj 文件中的 CODE_SIGN_IDENTITY、PROVISIONING_PROFILE_SPECIFIER、DEVELOPMENT_TEAM、PRODUCT_BUNDLE_IDENTIFIER
    sed -i '' "s/PRODUCT_BUNDLE_IDENTIFIER = .*/PRODUCT_BUNDLE_IDENTIFIER = \"$PRODUCT_BUNDLE_IDENTIFIER\";/g" $PROJECT_PBXPROJ_PATH
    sed -i '' "s/CODE_SIGN_IDENTITY = .*/CODE_SIGN_IDENTITY = \"$CODE_SIGN_IDENTITY\";/g" $PROJECT_PBXPROJ_PATH
    sed -i '' "s/\"CODE_SIGN_IDENTITY\[sdk=iphoneos\*\]\" = .*/\"CODE_SIGN_IDENTITY[sdk=iphoneos*]\" = \"$CODE_SIGN_IDENTITY\";/g" "$PROJECT_PBXPROJ_PATH"
    sed -i '' "s/PROVISIONING_PROFILE_SPECIFIER = .*/PROVISIONING_PROFILE_SPECIFIER = \"$PROVISIONING_PROFILE_SPECIFIER\";/g" $PROJECT_PBXPROJ_PATH
    sed -i '' "s/\"PROVISIONING_PROFILE_SPECIFIER\[sdk=iphoneos\*\]\" = .*/\"PROVISIONING_PROFILE_SPECIFIER[sdk=iphoneos*]\" = \"$PROVISIONING_PROFILE_SPECIFIER\";/g" "$PROJECT_PBXPROJ_PATH"
    sed -i '' "s/DEVELOPMENT_TEAM = .*/DEVELOPMENT_TEAM = \"$DEVELOPMENT_TEAM\";/g" $PROJECT_PBXPROJ_PATH
    sed -i '' "s/\"DEVELOPMENT_TEAM\[sdk=iphoneos\*\]\" = .*/\"DEVELOPMENT_TEAM[sdk=iphoneos*]\" = \"$DEVELOPMENT_TEAM\";/g" "$PROJECT_PBXPROJ_PATH"
    cd ../../
    # archive
    xcodebuild archive -workspace ${WORKSPACE} -scheme ${APP_NAME} -configuration ${CONFIGURATION_TYPE} -archivePath ${ARCHIVE_PATH} -destination "generic/platform=iOS"
    # export ipa
    xcodebuild -exportArchive -archivePath ${ARCHIVE_FILE_PATH}  -exportPath ${OUTPUT_PATH} -exportOptionsPlist ${EXPORT_OPTIONS_PLIST}
}

func $*