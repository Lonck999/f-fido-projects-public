# 定義函式來更新 host
updateHost() {
  local newHost="$1"
  sed -i '' "s/android:host=\"[^\"]*\"/android:host=\"$newHost\"/g" $PWD/android/app/src/main/AndroidManifest.xml
  sed -i '' "s/applinks:[^\"]*/applinks:$newHost\?mode=developer\<\/string\>/g" $PWD/ios/App/App/App.entitlements
}

# 替換 AndroidManifest.xml 和 App.entitlements 內的 Universal Link host
updateHost "fido.tcb-test.com.tw"

# npm run build
npm run build-tcb.sit

# sync in platforms
npx cap sync

echo "Build complete..."