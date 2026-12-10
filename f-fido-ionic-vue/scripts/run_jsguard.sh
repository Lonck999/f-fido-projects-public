filePath="www"
fileOutPath="www_out"
res_target_str="public/js/ts_advancedHttp.js,public/js/ts_cryptoUtil.js,public/js/vue_MEGAModalVerifyID.js"
srcDir="$PWD/dist/js"
destDir="$PWD/jsguard/www/public/js"
outDir="$PWD/jsguard/www_out/public/js"

# 檢查打包文件是否存在
if [ ! -d "$srcDir" ]; then
  echo "error $srcDir 不存在"
  exit 1
fi

mkdir -p "$destDir"

# 複製文件
cp -R "$srcDir/"* "$destDir/"
# 切換目錄
cd $PWD/jsguard

java -jar dexguard.jar -injars $filePath -outjars $fileOutPath -obfuscatejavascript ${res_target_str} -javascriptconfiguration js_protect_mega.yml
# 複製回原目錄
cp -R "$outDir/"* "$srcDir/"

rm -rf "$filePath"

rm -rf "$fileOutPath"

cd ..
