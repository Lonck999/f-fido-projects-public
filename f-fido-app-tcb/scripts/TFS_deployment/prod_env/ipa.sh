# 設定路徑
IOS_PATH="$PWD/ios"
WORKSPACE="$IOS_PATH/App/App.xcworkspace"

# 日期
DATE="$(date +%Y%m%d%H%M)"

# Schemes name
SCHEMES_NAME="App"
CONFIGURATION_TYPE="Debug"

# output path
OUTPUT_PATH="$IOS_PATH/ipa_output"

# exportOptionsPlist
EXPORT_OPTIONS_PLIST="$PWD/scripts/ios_ExportOptions/ExportOptions_prod.plist"

# archive
ARCHIVE_PATH="$OUTPUT_PATH/${SCHEMES_NAME}_$DATE"
ARCHIVE_FILE_PATH="$ARCHIVE_PATH.xcarchive"

# 執行
# 設定identifier
DEVELOPMENT_TEAM="HDSEH7RYKV"
PRODUCT_BUNDLE_IDENTIFIER="tw.com.tcb-bank.ffido.release"
CODE_SIGN_IDENTITY="Apple Development"
CODE_SIGN_STYLE="Automatic"

# 先刪除ipa_output資料夾內容
find $OUTPUT_PATH -mindepth 1 -delete

# 替换 project.pbxproj 文件中的設定
sed -i '' "s/CODE_SIGN_IDENTITY = .*/CODE_SIGN_IDENTITY = \"$CODE_SIGN_IDENTITY\";/g" App.xcodeproj/project.pbxproj
sed -i '' "s/CODE_SIGN_STYLE = .*/CODE_SIGN_STYLE = \"$CODE_SIGN_STYLE\";/g" App.xcodeproj/project.pbxproj
sed -i '' "s/DEVELOPMENT_TEAM = .*/DEVELOPMENT_TEAM = $DEVELOPMENT_TEAM;/g" App.xcodeproj/project.pbxproj
sed -i '' "s/PRODUCT_BUNDLE_IDENTIFIER = .*/PRODUCT_BUNDLE_IDENTIFIER = $PRODUCT_BUNDLE_IDENTIFIER;/g" App.xcodeproj/project.pbxproj

cd $PWD

# archive
xcodebuild archive -workspace ${WORKSPACE} -scheme ${SCHEMES_NAME} -configuration ${CONFIGURATION_TYPE} -archivePath ${ARCHIVE_PATH} -destination "generic/platform=iOS"
# export ipa
xcodebuild -exportArchive -archivePath ${ARCHIVE_FILE_PATH}  -exportPath ${OUTPUT_PATH} -exportOptionsPlist ${EXPORT_OPTIONS_PLIST}