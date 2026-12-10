# Delete node_modules package-lock.json
echo "Start to clean Node Modules..."
npm run clean-node-modules

# Delete capacitor-cordova-android-plugins & all build
echo "Start to clean capacitor-cordova-android-plugins & build..."
rm -rf ./android/capacitor-cordova-android-plugins ./android/app/build
find ./custom-plugin -type d -name build -exec rm -rf {} \;

echo "delete complete..."