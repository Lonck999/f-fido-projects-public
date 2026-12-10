# 【 使用方法 】
#  請於 Build Phaases -> 左上加號(+) -> New Run Sctipt Phase -> 加入以下內容兩行 shell script 內容：
#
#  GuardSpec_PATH=<Your_GuardSpec_Dir_Name>
#  sh ${SRCROOT}/$GuardSpec_PATH/runInspectionReport.sh > ${SRCROOT}/$GuardSpec_PATH/InspectionReport.log
#
#  注意：<Your_GuardSpec_Dir_Name> 為「你的 GuardSpec 資料夾目錄位於專案中的相對位置」

GuardSpecPATH=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | grep 'Wcompile-gs,' | sed 's/-Wcompile-gs,//g')

echo "EnsureIT Inspection Report"
echo ""
echo "Report creation date：$(date +'%Y/%m/%d %H:%M:%S')"
echo ""

DEBUG_CHECK=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | \
    grep '-ensureit-debug\|-ensureit-debug-verbose\|-Wgs,-debug=printf\|-Wgs,-debug=asl')
if [ $DEBUG_CHECK ];  then
    echo "**********************************************************************"
    echo "***                                                                ***"
    echo "***                       --- WARNING!! ---                        ***"
    echo "***                                                                ***"
    echo "***        You are currently using debug related parameters.       ***"
    echo "***                                                                ***"
    echo "**********************************************************************"
    echo ""
    echo ""
fi

DoNothing_CHECK=$(grep 'define Do_nothing ' $GuardSpecPATH | awk -F' ' '{print $3}' | grep -i 'Enable')

if [ $DoNothing_CHECK ];  then
    echo "**********************************************************************"
    echo "***                                                                ***"
    echo "***                       --- WARNING!! ---                        ***"
    echo "***                                                                ***"
    echo "***              GuardSpec Do_nothing is set to Enable.            ***"
    echo "***                                                                ***"
    echo "**********************************************************************"
    echo ""
    echo ""
fi

echo "**********************************************************************"
echo "*                          EIT Information                           *"
echo "**********************************************************************"
echo ""

version=$($ENSUREIT_DIR/bin/ensureit --version)
license=$($ENSUREIT_DIR/bin/ensureit --license-display | grep "token\|Expiration")

if [ ! $version ];  then
    echo "Version Error"
else
    $ENSUREIT_DIR/bin/ensureit --version
fi

if [ ! $license ];  then
    echo "License Error"
else
    $ENSUREIT_DIR/bin/ensureit --license-display | grep "token\|Expiration"
fi










# ↓ ↓ ↓ 報告描述之參數設定 ↓ ↓ ↓

pass='[  pass   ]'
fail='[  fail   ]'
warning='[ warning ]'

title1='1. 檢查 ENSUREIT_DIR 路徑'
reErr1="  >> 找不到「$ENSUREIT_DIR」目錄，請確認 EnsureIT.Protection.xcconfig 文件中的 ENSUREIT_DIR 設定是否正確"

title2='2. 檢查 Xcode 是否有匯入 EIT 設定'
reErr2='  >> 找不到「$ENSUREIT_LDFLAGS」參數，請確認 EnsureIT.Protection.xcconfig 文件是否正確匯入至 Xcode 中，並確認裡面的 include 路徑是否正確'

title3='3. 檢查 License 設定'
reErr3_1='  >> 若 EIT Information 中出現「License Error」，請嘗試以下方法設定 License：'
reErr3_2='  >> 第一步 -> 打開終端機(Terminal)，切換到 EIT 產品目錄的 bin 資料夾底下'
reErr3_3='  >> 第二步 -> 執行「source ./setenv.sh」，設定 EIT 環境變數'
reErr3_4='  >> 第三步 -> 執行「./ensureit --license-display」，完成 License 設定'

title4='4. 檢查 Enable Bitcode 設定是否為 NO'
reErr4='  >> 請把 Enable Bitcode 改成 NO'

title5='5. 檢查是否有 ${ENSUREIT_LDFLAGS} 設定'
reErr5='  >> 請在 Other Linker Flags 中新增「${ENSUREIT_LDFLAGS}」'

title6='6. 檢查是否有 -Wcompile-gs,<GuardSpec PATH> 設定'
reErr6='  >> 請在 Other Linker Flags 中新增「-Wcompile-gs,<GuardSpec PATH>」'

title7='7. 檢查是否有 -ensureit-compile 設定'
reErr7='  >> 若有防護 C/Cpp/Objective-C 的需求，請在 Other C Flags 中新增「-ensureit-compile」'

title8='8. 檢查是否有 ${ENSUREIT_SWIFT_COMPILE} 設定'
reErr8='  >> 若有防護 Swift 的需求，請在 Other Swift Flags 中新增「${ENSUREIT_SWIFT_COMPILE}」'


dSYMtitle1='1. 檢查 Deployment → Deployment Postprocessing 是否為 YES'
dSYMreErr1="  >> 設定為 ${DEPLOYMENT_POSTPROCESSING} "

dSYMtitle2='2. 檢查 Deployment → Strip Debug Symbols During Copy 是否為 YES'
dSYMreErr2="  >> 設定為 ${COPY_PHASE_STRIP} "

dSYMtitle3='3. 檢查 Deployment → Strip Linked Product 是否為 YES'
#dSYMreErr3="  >> 設定為 ${STRIP_INSTALLED_PRODUCT} "
dSYMreErr3="  >> 該設定需手動確認"

dSYMtitle4='4. 檢查 Deployment → Strip Style 是否為 all'
dSYMreErr4="  >> 設定為 ${STRIP_STYLE} "

dSYMtitle5='5. 檢查 Apple Clang - Code Generation → Generate Debug Symbols 是否為 YES'
#dSYMreErr5="  >> 設定為 ${GCC_GENERATE_DEBUGGING_SYMBOLS} "
dSYMreErr5="  >> 該設定需手動確認"

dSYMtitle6='6. 檢查 Build Options → Debug Information Format 是否為 dwarf-with-dsym'
dSYMreErr6="  >> 設定為 ${DEBUG_INFORMATION_FORMAT} "

dSYMtitle7='7. 檢查是否有 -ensureit-enable-dsym 設定'
dSYMreErr7='  >> 無「-ensureit-enable-dsym」設定'

dSYMtitle8='8. 檢查是否有 -Wfin,-disable-strip 設定'
dSYMreErr8='  >> 無「-ensureit-enable-dsym」設定'

dSYMtitle9='9. 檢查 Apple Clang - Code Generation → Optimization Level 是否為 0'
dSYMreErr9="  >> 設定為 ${GCC_OPTIMIZATION_LEVEL} "

dSYMtitle10='10. 檢查 Swift Compiler - Code Generation → Optimization Level 是否為 -Onone'
dSYMreErr10="  >> 設定為 ${SWIFT_OPTIMIZATION_LEVEL} "


    
    
    
    
    
    
    
    




echo ""
echo ""
echo ""
echo ""
echo ""
echo "**********************************************************************"
echo "*                       EIT Setup Check Report                       *"
echo "**********************************************************************"
echo ""

# ======================================================================== Check 1 ======
if [ ! -d "$ENSUREIT_DIR" ]; then
    printf "%-11s %s\n %-11s %s\n\n" "$fail" "$title1" " " "$reErr1"
else
    printf "%-11s %s \n %-11s %s\n\n" "$pass" "$title1" " " "  ETI PATH => $ENSUREIT_DIR"
    
fi

# ======================================================================== Check 2 ======
if [ ! -n "${ENSUREIT_LDFLAGS}" ]; then
    printf "%-11s %s\n %-11s %s\n\n" "$fail" "$title2" " " "$reErr2"
else
    printf "%-11s %s \n\n" "$pass" "$title2"
fi


# ======================================================================== Check 3 ======
if [ ! $license ];  then
    printf "%-11s %s\n %-11s %s\n %-11s %s\n %-11s %s\n %-11s %s\n\n" "$fail" "$title3" \
           " " "$reErr3_1" " " "$reErr3_2" " " "$reErr3_3" " " "$reErr3_4"
else
    printf "%-11s %s \n\n" "$pass" "$title3"
fi


# ======================================================================== Check 4 ======
if [ "${ENABLE_BITCODE}" != "NO" ]; then
    printf "%-11s %s\n %-11s %s\n\n" "$fail" "$title4" " " "$reErr4"
else
    
    printf "%-11s %s \n\n" "$pass" "$title4"
fi


# ======================================================================== Check 5 ======
LDFLAGS=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | grep -e '-ensureit-link')
if [ ! $LDFLAGS ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$title5" " " "$reErr5"
else
    printf "%-11s %s \n\n" "$pass" "$title5"
fi


# ======================================================================== Check 6 ======
GuardSpec=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | grep -e '-Wcompile-gs,')
if [ ! $GuardSpec ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$title6" " " "$reErr6"
else
    printf "%-11s %s \n %-11s %s\n\n" "$pass" "$title6" " " "  Flag => $GuardSpec"
fi


# ======================================================================== Check 7 ======
LDFLAGS=$(echo ${OTHER_CFLAGS} | sed 's/ /\n/g' | grep -e '-ensureit-compile')
if [ ! $LDFLAGS ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$warning" "$title7" " " "$reErr7"
else
    printf "%-11s %s \n\n" "$pass" "$title7"
fi


# ======================================================================== Check 8 ======
SWIFTFLAGS=$(echo ${OTHER_SWIFT_FLAGS} | sed 's/ /\n/g' | grep 'xcode-swiftc-wrapper')
if [ ! $SWIFTFLAGS ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$warning" "$title8" " " "$reErr8"
else
    printf "%-11s %s \n\n" "$pass" "$title8"
fi









echo ""
echo ""
echo ""
echo ""
echo ""
echo "**********************************************************************"
echo "*                        dSYM Settings Report                        *"
echo "**********************************************************************"
echo ""

# ======================================================================== Check 1 ======
#echo ${DEPLOYMENT_POSTPROCESSING}
if [ "${DEPLOYMENT_POSTPROCESSING}" != "YES" ]; then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$dSYMtitle1" " " "$dSYMreErr1"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle1"
fi

# ======================================================================== Check 2 ======
#echo ${COPY_PHASE_STRIP}
if [ "${COPY_PHASE_STRIP}" != "YES" ]; then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$dSYMtitle2" " " "$dSYMreErr2"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle2"
fi

# ======================================================================== Check 3 ======
#echo ${STRIP_INSTALLED_PRODUCT}
if [ "${STRIP_INSTALLED_PRODUCT}" != "YES" ]; then
    printf "%-11s %s \n %-11s %s\n\n" "$warning" "$dSYMtitle3" " " "$dSYMreErr3"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle3"
fi

# ======================================================================== Check 4 ======
#echo ${STRIP_STYLE}
CONTENT=$(echo ${STRIP_STYLE} | sed 's/ /\n/g' | grep -e 'all')
if [ ! $CONTENT ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$dSYMtitle4" " " "$dSYMreErr4"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle4"
fi

# ======================================================================== Check 5 ======
#echo ${GCC_GENERATE_DEBUGGING_SYMBOLS}
if [ "${GCC_GENERATE_DEBUGGING_SYMBOLS}" != "YES" ]; then
    printf "%-11s %s \n %-11s %s\n\n" "$warning" "$dSYMtitle5" " " "$dSYMreErr5"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle5"
fi

# ======================================================================== Check 6 ======
#echo ${DEBUG_INFORMATION_FORMAT}
CONTENT=$(echo ${DEBUG_INFORMATION_FORMAT} | sed 's/ /\n/g' | grep -e 'dwarf-with-dsym')
if [ ! $CONTENT ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$dSYMtitle6" " " "$dSYMreErr6"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle6"
fi

# ======================================================================== Check 7 ======
CONTENT=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | grep -e '-ensureit-enable-dsym')
if [ ! $CONTENT ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$title7" " " "$dSYMreErr7"
else
    printf "%-11s %s \n\n" "$pass" "$title7"
fi

# ======================================================================== Check 8 ======
CONTENT=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | grep -e '-Wfin,-disable-strip')
if [ ! $CONTENT ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$title8" " " "$dSYMreErr8"
else
    printf "%-11s %s \n\n" "$pass" "$title8"
fi

# ======================================================================== Check 9 ======
#echo ${GCC_OPTIMIZATION_LEVEL}
CONTENT=$(echo ${GCC_OPTIMIZATION_LEVEL} | sed 's/ /\n/g' | grep -e '0')
if [ ! $CONTENT ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$dSYMtitle9" " " "$dSYMreErr9"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle9"
fi

# ======================================================================== Check 10 ======
#echo ${SWIFT_OPTIMIZATION_LEVEL}
CONTENT=$(echo ${SWIFT_OPTIMIZATION_LEVEL} | sed 's/ /\n/g' | grep -e '-Onone')
if [ ! $CONTENT ];  then
    printf "%-11s %s \n %-11s %s\n\n" "$fail" "$dSYMtitle10" " " "$dSYMreErr10"
else
    printf "%-11s %s \n\n" "$pass" "$dSYMtitle10"
fi


#printf "%-2s %-18s %-2s\n    "  '【'   'Deployment => Deployment Postprocessing'  '】'
#printf "    ${DEPLOYMENT_POSTPROCESSING}\n\n"
#
#printf "%-2s %-18s %-2s\n    "  '【'   'Deployment => Strip Debug Symbols During Copy'  '】'
#printf "    ${COPY_PHASE_STRIP}\n\n"
#
#printf "%-2s %-18s %-2s\n    "  '【'   'Deployment => Strip Linked Product'  '】'
#printf "    ${STRIP_INSTALLED_PRODUCT}\n\n"
#
#printf "%-2s %-18s %-2s\n    "  '【'   'Deployment => Strip Style'  '】'
#printf "    ${STRIP_STYLE}\n\n"
#
#printf "%-2s %-18s %-2s\n    "  '【'   'Apple Clang - Code Generation => Optimization Level'  '】'
#printf "    ${GCC_GENERATE_DEBUGGING_SYMBOLS}\n\n"
#
#printf "%-2s %-18s %-2s\n    "  '【'   'Build Options => Debug Information Format'  '】'
#printf "    ${DEBUG_INFORMATION_FORMAT}\n\n"





echo ""
echo ""
echo ""
echo ""
echo ""
echo "**********************************************************************"
echo "*                            Other Report                            *"
echo "**********************************************************************"
echo ""


printf "%-2s %-18s %-2s\n"      '【'   'Xcode Version'      '】'
printf "    ${XCODE_PRODUCT_BUILD_VERSION}\n"
printf "    $(echo ${CCHROOT} | awk -F'/' '{print $(NF - 1)}')\n\n"

printf "%-2s %-18s %-2s\n"      '【'   'ENSUREIT_DIR'       '】'
printf "    ${ENSUREIT_DIR}\n\n"

printf "%-2s %-18s %-2s\n    "  '【'   'GuardSpec PATH'     '】'
GuardSpecPATH=$(echo ${OTHER_LDFLAGS} | sed 's/ /\n/g' | grep 'Wcompile-gs,' | sed 's/-Wcompile-gs,//g')
printf "$(pwd GuardSpecPATH)/$GuardSpecPATH\n\n"

printf "%-2s %-18s %-2s\n"      '【'   'Enable Bitcode'     '】'
printf "    ${ENABLE_BITCODE}\n\n"

printf "%-2s %-18s %-2s\n    "  '【'   'Other Linker Flags' '】'
echo ${OTHER_LDFLAGS} | sed 's/ /\n    /g'
echo ""

printf "%-2s %-18s %-2s\n    "  '【'   'Other C Flags'      '】'
echo ${OTHER_CFLAGS} | sed 's/ /\n    /g'
echo ""

printf "%-2s %-18s %-2s\n    "  '【'   'Other Swift Flags'  '】'
echo ${OTHER_SWIFT_FLAGS} | sed 's/ /\n    /g'


printf "%-2s %-18s %-2s\n    "  '【'   'Apple Clang - Code Generation -> Optimization Level'  '】'
printf "    ${GCC_OPTIMIZATION_LEVEL}\n\n"

printf "%-2s %-18s %-2s\n    "  '【'   'Swift Compiler - Code Generation -> Optimization Level'  '】'
printf "    ${SWIFT_OPTIMIZATION_LEVEL}\n\n"
