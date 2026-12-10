#目標文件
ZIM_ANDROID_TARGET_PATH="$PWD/android/app/libs/zdetection-v5.aar"
ZIM_IOS_TARGET_PATH="$PWD/ios/App/App/ZDefend.framework"
#來源文件
ZIM_ANDROID_SOURCE_PATH="$PWD/zim/android/prod/zdetection-v5.aar"
ZIM_IOS_SOURCE_PATH="$PWD/zim/ios/prod/ZDefend.framework"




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
          ZIM_ANDROID_SOURCE_PATH="$PWD/zim/android/sit/zdetection-v5.aar"
          ZIM_IOS_SOURCE_PATH="$PWD/zim/ios/sit/ZDefend.framework"
          ;;
      mega.uat)
          ZIM_ANDROID_SOURCE_PATH="$PWD/zim/android/uat/zdetection-v5.aar"
          ZIM_IOS_SOURCE_PATH="$PWD/zim/ios/uat/ZDefend.framework"
          ;;
  esac
  if [ -f "$ZIM_ANDROID_SOURCE_PATH" ] || [ -f "$ZIM_IOS_SOURCE_PATH" ]; then
      # 複製文件
      cat "$ZIM_ANDROID_SOURCE_PATH" > "$ZIM_ANDROID_TARGET_PATH"
      rm -rf "$ZIM_IOS_TARGET_PATH"
      mkdir -p "$ZIM_IOS_TARGET_PATH"
      cp -R "$ZIM_IOS_SOURCE_PATH/"* "$ZIM_IOS_TARGET_PATH/"
      echo "MODE=$MODE"
      echo "zim change success"
  else
      echo "change fail。"
  fi
}
func $*