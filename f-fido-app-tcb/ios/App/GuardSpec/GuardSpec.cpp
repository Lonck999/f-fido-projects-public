#include "EnsureIT.h"
#include <stdio.h>
#include <string.h>
#include <stdlib.h>

using namespace eit; 

// 定義Enable 與 Disable
#define Enable 1
#define Disable 0

/*
 *  快捷開啟關閉功能欄
 *  
 *  此處可以調整各個Guards是否要開啟或關閉
 *  註：請注意下方的Enable勿拼錯，否則視同Disable
 *  註2：未使用的Guards請移除相關描述
 *
 */

//Enable - 關閉所有反應動作
#define Do_nothing Disable

//靜態防護
#define Obfuscate Enable
#define StringEncryption Enable

//動態防護 - Layer 1
#define Checksum Enable
#define DebuggerDetection Enable
#define FridaDetection Enable
#define HookDetection Enable
#define JBDetection Enable
#define ResourceVerification Enable
#define Repair Enable

//動態防護 - Guard Network 
#define L2_Guards Enable
#define L3_Guards Enable
#define L4_Guards Enable



int main(int argc, char* argv[])
{
    GuardSpec gs;

    gs.seed(1);

    /****************************** Range Set part ******************************/
    // Use for obfuscate, stringEncryption, checksum, repair, resourceVerification guards

    // Default protected range
    RangeExpr& range_default =
        gs.function("[Tt]oken",REGEX)+
        gs.function("[Dd][Ee][Ss]",REGEX)+
        gs.function("[Kk]ey",REGEX);


    // Protect invoc location
    RangeExpr& range_Loc = 
        gs.function("main");

    

    /****************************** Location Set part ******************************/

    LocExpr& Loc_l1_csg_1 = gs.periodicInvocation(20,120);
    
    LocExpr& Loc_l1_ddg_1 = gs.periodicInvocation(10,60);
    
    LocExpr& Loc_l1_didg_1= gs.periodicInvocation(15,120);
    
    LocExpr& Loc_l1_hdg_1 = gs.periodicInvocation(18,120);
    
    LocExpr& Loc_l1_jdg_1 = gs.periodicInvocation(10,120);
    
    LocExpr& Loc_l1_rvg_1 = gs.function("Delegate.*DidBecomeActive.*FTo",REGEX).entry()+
                            gs.periodicInvocation(5,120);
    
    LocExpr& Loc_l1_rpg_1 = gs.function("Delegate.*DidBecomeActive.*FTo",REGEX).entry();

    LocExpr& Loc_l2_csg_1 = gs.periodicInvocation(50,120);


    LocExpr& Loc_l3_csg_1 = gs.periodicInvocation(60,120);


    LocExpr& Loc_l4_csg_1 = gs.periodicInvocation(70,120);
    
    LocExpr& Loc_l4_rpg_1 = gs.function("Delegate.*DidBecomeActive.*FTo",REGEX).entry();
    
    
    
    /****************************** Obuscation part ******************************/
    #if Obfuscate
        gs.obfuscate(gs.sourceBitcode(), 100);
        gs.obfuscate(range_default + range_Loc, 100);
        gs.obfuscate(gs.allGuards(), 100);

        // RangeExpr& range_inlining = 
        // gs.function("main");
        // gs.obfuscate(range_inlining,200).enableInlining();

    #endif
    
    /****************************** String encryption part ******************************/
    #if StringEncryption
        StringEncryptionGuard& l1_seg_1 = 
            gs.encryptStrings(
                /*name */ "l1_seg_1",
                /*range*/ gs.sourceBitcode()
            );
    #endif
    
    
    /****************************** Layer 1 ******************************/
    // Checksum
    #if Checksum
        ChecksumGuard& l1_csg_1 = 
            gs.checksum(
                /*name */ "l1_csg_1",
                /*invoc*/ Loc_l1_csg_1,
                /*range*/ gs.sourceBitcode()
            ).setTamperAction(gs.function("checksum"));

    
        // FuncExpr& checksumFunc_L1_1 = gs.function("");
        // FuncExpr& checksumFunc_L1_2 = gs.function("");
        // l1_csg_1.setTamperAction(checksumFunc_L1_1);
        // l1_csg_2.setTamperAction(checksumFunc_L1_2);

        #if Do_nothing
            l1_csg_1.setTamperAction("do_nothing");
        #endif
    #endif 
    
    
    // DebuggerDetection
    #if DebuggerDetection
            DebuggerDetectionGuard& l1_ddg_1 =  
            gs.detectDebugger(
                /*name */ "l1_ddg_1",
                /*invoc*/ Loc_l1_ddg_1
            ).setTamperAction(gs.function("debuggerDetection"));



        // FuncExpr& debuggerFunc = gs.function("");
        // l1_ddg_1.setTamperAction(debuggerFunc);

        #if Do_nothing
            l1_ddg_1.setTamperAction("do_nothing");
        #endif
    #endif
    
    #if FridaDetection//Frida Detection

        std::set<eit::DIDAlgorithm> algorithms;
        algorithms.insert(eit::FridaPresenceDetectionQuickScan);

        DynamicInstrumentationDetectionGuard& l1_didg_1 = 
            gs.detectDynamicInstrumentation(
            /*name     */ "l1_didg_1",
            /*invoc    */ Loc_l1_didg_1,
            /*algorithm*/ algorithms
            ).setTamperAction(gs.function("dynamicInstrumentationDetection"));


        #if Do_nothing
            l1_didg_1.setTamperAction("do_nothing");
        #endif
    #endif


    // HookDetection
    #if HookDetection
        HookDetectionGuard& l1_hdg_1 = 
            gs.detectHooking(
                /*name */ "l1_hdg_1",
                /*invoc*/ Loc_l1_hdg_1
            ).setTamperAction(gs.function("hookDetection")).addCommonlyHookedFunctions().setInternal();
        
        // FuncExpr& hookFunc_1 = gs.function("");
        // FuncExpr& hookFunc_2 = gs.function("");
        // l1_hdg_1.setTamperAction(hookFunc_1);
        // l1_hdg_2.setTamperAction(hookFunc_2);

        #if Do_nothing
            l1_hdg_1.setTamperAction("do_nothing");
        #endif
    #endif
    
    // JailbreakDetection
    #if JBDetection
        JailbreakDetectionGuard& l1_jdg_1 = 
            gs.detectJailbreak(
                /*name */ "l1_jdg_1",
                /*invoc*/ Loc_l1_jdg_1
            ).setTamperAction(gs.function("jailBreakDetection"));

        // FuncExpr& jailBreakFunc = gs.function("");
        // l1_jdg_1.setTamperAction(jailBreakFunc);    

        #if Do_nothing
            l1_jdg_1.setTamperAction("do_nothing");
        #endif
    #endif
    
    // ResourceVerification
    #if ResourceVerification
        // Protect the file you want protect in resourceVerification
        FileExpr& range_file =
            gs.file("public/certificates/fido.tcb-bank.com.tw_new.cer")+
            gs.file("public/certificates/fido.tcb-bank.com.tw_old.cer")+
            gs.file("public/certificates/fido.tcb-test.com.tw_old.cer")+
            gs.file("public/certificates/fido.tcb-test.com.tw_new.cer")+
            gs.file("public/certificates/tcb.apps.oc.webcomm.com.tw.cer");

        ResourceVerificationGuard& l1_rvg_1 = 
            gs.resourceVerification(
                /*name */ "l1_rvg_1",
                /*invoc*/ Loc_l1_rvg_1,
                /*files*/ range_file
            ).setTamperAction(gs.function("resourceVerification"));
        
        // FuncExpr& resourceVerificationFunc = gs.function("");
        // l1_rvg_1.setTamperAction(resourceVerificationFunc);       

        #if Do_nothing
            l1_rvg_1.setTamperAction("do_nothing");
        #endif
    #endif
        
    // repair iOS & tvOS can only support protectData
    #if Repair
        // Protect module
        RangeExpr& range_module =
            gs.module("AppDelegate");

        RepairGuard& l1_rpg_1 = 
            gs.repair(
                /*name */ "l1_rpg_1",
                /*invoc*/ Loc_l1_rpg_1,
                /*range*/ range_module
            ).protectDataOnly();
    #endif
    
    #if Checksum
        /****************************** Layer 2 ******************************/
        #if L2_Guards
            ChecksumGuard& l2_csg_1 = 
            gs.checksum(
                /*name */ "l2_csg_1",
                /*invoc*/ Loc_l2_csg_1,
                /*range*/ gs.guard("l1_",SUBSTRING)
            ).setExecutionProbability(0.75).setTamperAction(gs.function("checksum"));

            #if Do_nothing
                l2_csg_1.setTamperAction("do_nothing");

            #endif

            /****************************** Layer 3 ******************************/
            #if L3_Guards
                ChecksumGuard& l3_csg_1 = 
                gs.checksum(
                            /*name */ "l3_csg_1",
                            /*invoc*/ Loc_l3_csg_1,
                            /*range*/ gs.guard("l2_",SUBSTRING)
                            ).setExecutionProbability(0.5).setTamperAction(gs.function("checksum"));
    
                #if Do_nothing
                    l3_csg_1.setTamperAction("do_nothing");
                #endif

                /****************************** Layer 4 ******************************/
                #if L4_Guards
                    RepairGuard& l4_rpg_1 = 
                        gs.repair(
                            /*name */ "l4_rpg_1",
                            /*invoc*/ Loc_l4_rpg_1,
                            /*range*/ gs.allGuards() - gs.guard("l4_rpg_1")
                        ).protectDataOnly().setExecutionProbability(0.125);
    
                    ChecksumGuard& l4_csg_1 =
                        gs.checksum(
                                    /*name */ "l4_csg_1",
                                    /*invoc*/ Loc_l4_csg_1,
                                    /*range*/ gs.guard("l3_",SUBSTRING)
                                    ).setExecutionProbability(0.125).setTamperAction(gs.function("checksum"));
                    #if Do_nothing
                        l4_csg_1.setTamperAction("do_nothing"));
                    #endif
                #endif
            #endif
        #endif
    #endif
    
    
    /****************************** End of guards ******************************/
    

    gs.execute(argc, argv);
    
    return 0;
}
