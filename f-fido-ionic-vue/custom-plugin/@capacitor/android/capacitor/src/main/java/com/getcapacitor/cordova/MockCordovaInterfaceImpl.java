package com.getcapacitor.cordova;

import android.app.Activity;

import androidx.appcompat.app.AppCompatActivity;

import org.apache.cordova.CordovaInterfaceImpl;
import org.apache.cordova.CordovaPlugin;

import java.util.concurrent.Executors;

public class MockCordovaInterfaceImpl extends CordovaInterfaceImpl {
  public MockCordovaInterfaceImpl(Activity activity) {
    super((AppCompatActivity) activity, Executors.newCachedThreadPool());
  }

  public CordovaPlugin getActivityResultCallback(){
    return this.activityResultCallback;
  }
}
