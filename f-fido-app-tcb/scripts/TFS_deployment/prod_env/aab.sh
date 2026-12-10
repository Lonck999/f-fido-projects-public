# 需將JAVA_HOME環境參數調成JDK 11，在此用Android Studio內建JDK，如包版機未安裝Android Studio，再另外安裝離線版JDK 11
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"

# 先刪除build
npm run clean-android-build

# 路徑設定到android專案
ANDROID_PATH="$PWD/android"

# 以下 在android資料夾操作
cd $ANDROID_PATH

# release aab
./gradlew bundleRelease