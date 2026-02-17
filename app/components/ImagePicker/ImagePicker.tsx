import React, { useState } from "react";
import { Platform, Alert, Linking } from "react-native";
import { check, PERMISSIONS, RESULTS, request } from "react-native-permissions";
import PickerModal from "../ImagePickerModal/PickerModal";
import ImageCropPicker from "react-native-image-crop-picker";
import { showCustomAlertMessage } from "../showAlertMessage";
import DeviceInfo from "react-native-device-info";

const FormImagePicker = ({
  value,
  touched,
  error,
  onImageChange,
  showPreview = false,
  renderTrigger,
  isBackgroundImage,
  ...rest
}: any) => {
  const [isVisible, setVisible] = useState(false);

  // Get Android API level for permission handling (Android 13+ = API 33+ uses READ_MEDIA_IMAGES)
  // For Android, getSystemVersion() returns API level as string (e.g., "33"), parse it
  const getAndroidApiLevel = () => {
    if (Platform.OS === 'android') {
      try {
        const versionString = DeviceInfo.getSystemVersion();
        const apiLevel = parseInt(versionString, 10);
        return isNaN(apiLevel) ? 0 : apiLevel;
      } catch (error) {
        return 0;
      }
    }
    return 0;
  };

  const selectImage = () => {
    setVisible(true);
  };

  const openSettings = () => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings:");
    } else {
      Linking.openSettings();
    }
  };

  async function handleCamera() {
    try {
      setTimeout(() => {
        ImageCropPicker.openCamera({
          cropping: isBackgroundImage ? false : true,
          cropperCircleOverlay: true,
          mediaType: "photo",
          cropperToolbarColor: '#1A1A1A',
          cropperToolbarWidgetColor: '#FFFFFF',
          cropperStatusBarColor: '#1A1A1A',
          cropperActiveWidgetColor: '#FFFFFF',
          cropperToolbarTitle: 'Edit Photo',
          freeStyleCropEnabled: false,
          showCropGuidelines: true,
          showCropFrame: true,
          hideBottomControls: false,
          cropperChooseText: 'Choose',
          cropperCancelText: 'Cancel',
          enableRotationGesture: true,
          avoidEmptySpaceAroundImage: true,
        })
          .then((image: any) => {
            onImageChange({
              uri: image.path,
              fileName: image.filename,
              type: image.mime,
            });
          })
          .catch((error) => {
            console.log("error--", error);
          });
      }, 1000);
    } catch (error) {
      console.log("error open camera", error);
    }
  };

  function handleImageLibrary() {
    try {
      setTimeout(() => {
        ImageCropPicker.openPicker({
          cropping: isBackgroundImage ? false : true,
          cropperCircleOverlay: true,
          mediaType: "photo",
          cropperToolbarColor: '#1A1A1A',
          cropperToolbarWidgetColor: '#FFFFFF',
          cropperStatusBarColor: '#1A1A1A',
          cropperActiveWidgetColor: '#FFFFFF',
          cropperToolbarTitle: 'Edit Photo',
          freeStyleCropEnabled: false,
          showCropGuidelines: true,
          showCropFrame: true,
          hideBottomControls: false,
          cropperChooseText: 'Choose',
          cropperCancelText: 'Cancel',
          enableRotationGesture: true,
          avoidEmptySpaceAroundImage: true,
        })
          .then((image: any) => {
            onImageChange({
              uri: image.path,
              fileName: image.filename,
              type: image.mime,
            });
          })
          .catch((error) => {
            console.log("error--", error);
          });
      }, 1000);
    } catch (error) {
      console.log("error open album", error);
    }
  }

  return (
    <>
      {renderTrigger(selectImage)}
      <PickerModal
        title="You can either take a picture or select one from your album."
        isVisible={isVisible}
        data={["Take a photo", "Select from album"]}
        onPress={async (selectedItem: string) => {
          setVisible(false);
          if (selectedItem === "Take a photo") {
            const cameraPermission = Platform.OS === "ios"
              ? PERMISSIONS.IOS.CAMERA
              : PERMISSIONS.ANDROID.CAMERA;

            // First check the current permission status
            check(cameraPermission)
              .then((result) => {
                switch (result) {
                  case RESULTS.UNAVAILABLE:
                    Alert.alert(
                      "Camera Permission Required",
                      "This feature is not available on this device.",
                      [{ text: "OK", style: "cancel" }]
                    );
                    break;
                  case RESULTS.DENIED:
                    // Permission never asked before - request it (will show native popup)
                    request(cameraPermission)
                      .then((requestResult) => {
                        switch (requestResult) {
                          case RESULTS.GRANTED:
                          case RESULTS.LIMITED:
                            // User allowed - proceed
                            handleCamera();
                            break;
                          case RESULTS.DENIED:
                            // User denied the popup - silently fail (user can try again later)
                            console.log("Camera permission denied by user");
                            break;
                          case RESULTS.BLOCKED:
                            // Permission blocked - show settings alert
                            Alert.alert(
                              "Camera Permission Required",
                              "App needs access to your camera for profile. Please go to app settings and grant permission",
                              [
                                { text: "Cancel", style: "cancel" },
                                { text: "Open Settings", onPress: openSettings },
                              ]
                            );
                            break;
                          default:
                            console.log("Unhandled permission result:", requestResult);
                            break;
                        }
                      })
                      .catch((error) => {
                        console.log("error requesting camera permission", error);
                      });
                    break;
                  case RESULTS.LIMITED:
                    // Already has limited access - proceed
                    handleCamera();
                    break;
                  case RESULTS.GRANTED:
                    // Already granted - proceed
                    handleCamera();
                    break;
                  case RESULTS.BLOCKED:
                    // Permission was blocked - show settings alert
                    Alert.alert(
                      "Camera Permission Required",
                      "App needs access to your camera for profile. Please go to app settings and grant permission",
                      [
                        { text: "Cancel", style: "cancel" },
                        { text: "Open Settings", onPress: openSettings },
                      ]
                    );
                    break;
                }
              })
              .catch((error) => {
                console.log("error checking camera permission", error);
              });
          } else {
            if (Platform.OS === "ios") {
              // Try to check permission status first
              // If check fails or returns UNAVAILABLE, open gallery directly
              // ImageCropPicker will handle permissions internally
              check(PERMISSIONS.IOS.PHOTO_LIBRARY)
                .then((result) => {
                  console.log("Photo library permission check result:", result);
                  switch (result) {
                    case RESULTS.UNAVAILABLE:
                      // On iOS, photo library should always be available
                      // If UNAVAILABLE is returned, it might be a false positive or permission not configured
                      // Try to open gallery directly - ImageCropPicker will handle permissions internally
                      console.log("Photo library returned UNAVAILABLE, opening gallery directly");
                      handleImageLibrary();
                      break;
                    case RESULTS.DENIED:
                      // Permission never asked before - request it (will show native popup)
                      request(PERMISSIONS.IOS.PHOTO_LIBRARY)
                        .then((requestResult) => {
                          switch (requestResult) {
                            case RESULTS.GRANTED:
                            case RESULTS.LIMITED:
                              // User allowed - proceed
                              handleImageLibrary();
                              break;
                            case RESULTS.DENIED:
                              // User denied the popup - silently fail (user can try again later)
                              console.log("Photo library permission denied by user");
                              break;
                            case RESULTS.BLOCKED:
                              // Permission blocked - show settings alert
                              Alert.alert(
                                "Photo library Permission Required",
                                "App needs access to your Photo library for profile. Please go to app settings and grant permission",
                                [
                                  { text: "Cancel", style: "cancel" },
                                  { text: "Open Settings", onPress: openSettings },
                                ]
                              );
                              break;
                            case RESULTS.UNAVAILABLE:
                              // Still unavailable after request - open gallery anyway
                              console.log("Permission still unavailable after request, opening gallery directly");
                              handleImageLibrary();
                              break;
                            default:
                              console.log("Unhandled permission result:", requestResult);
                              // Fallback: try opening gallery anyway
                              handleImageLibrary();
                              break;
                          }
                        })
                        .catch((error) => {
                          console.log("error requesting permission, opening gallery directly:", error);
                          // Fallback: open gallery directly
                          handleImageLibrary();
                        });
                      break;
                    case RESULTS.LIMITED:
                      // Already has limited access - proceed
                      handleImageLibrary();
                      break;
                    case RESULTS.GRANTED:
                      // Already granted - proceed
                      handleImageLibrary();
                      break;
                    case RESULTS.BLOCKED:
                      // Permission was blocked - show settings alert
                      Alert.alert(
                        "Photo library Permission Required",
                        "App needs access to your Photo library for profile. Please go to app settings and grant permission",
                        [
                          { text: "Cancel", style: "cancel" },
                          { text: "Open Settings", onPress: openSettings },
                        ]
                      );
                      break;
                  }
                })
                .catch((error) => {
                  console.log("error checking permission, opening gallery directly:", error);
                  // If check fails, open gallery directly - ImageCropPicker will handle permissions
                  handleImageLibrary();
                });
            } else {
              // Android photo library permission
              // Android 13+ (API 33+) uses READ_MEDIA_IMAGES, older versions use READ_EXTERNAL_STORAGE
              const androidApiLevel = getAndroidApiLevel();
              const photoPermission = androidApiLevel >= 33
                ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
                : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;

              // First check the current permission status
              check(photoPermission)
                .then((result) => {
                  switch (result) {
                    case RESULTS.UNAVAILABLE:
                      // On iOS, photo library should always be available
                      // This might be a false positive, so try requesting anyway
                      // or proceed directly since ImageCropPicker handles permissions internally
                      console.log("Photo library returned UNAVAILABLE, attempting to request anyway");
                      request(PERMISSIONS.IOS.PHOTO_LIBRARY)
                        .then((requestResult) => {
                          if (requestResult === RESULTS.GRANTED || requestResult === RESULTS.LIMITED) {
                            handleImageLibrary();
                          } else {
                            // Even if request fails, try to open gallery directly
                            // ImageCropPicker will handle the permission request internally
                            console.log("Permission request failed, trying to open gallery directly");
                            handleImageLibrary();
                          }
                        })
                        .catch((error) => {
                          console.log("Error requesting permission, opening gallery directly:", error);
                          // Fallback: Open gallery directly - ImageCropPicker handles permissions
                          handleImageLibrary();
                        });
                      break;
                    case RESULTS.DENIED:
                      // Permission never asked before - request it (will show native popup)
                      request(photoPermission)
                        .then((requestResult) => {
                          switch (requestResult) {
                            case RESULTS.GRANTED:
                              // User allowed - proceed
                              handleImageLibrary();
                              break;
                            case RESULTS.DENIED:
                              // User denied the popup - silently fail (user can try again later)
                              console.log("Photo library permission denied by user");
                              break;
                            case RESULTS.BLOCKED:
                              // Permission blocked - show settings alert
                              Alert.alert(
                                "Photo library Permission Required",
                                "App needs access to your Photo library for profile. Please go to app settings and grant permission",
                                [
                                  { text: "Cancel", style: "cancel" },
                                  { text: "Open Settings", onPress: openSettings },
                                ]
                              );
                              break;
                            default:
                              console.log("Unhandled permission result:", requestResult);
                              break;
                          }
                        })
                        .catch((error) => {
                          console.log("error requesting photo library permission", error);
                        });
                      break;
                    case RESULTS.LIMITED:
                      // Android doesn't typically use LIMITED, but handle it if it occurs
                      showCustomAlertMessage(
                        "Warning",
                        "The permission is limited: some actions are possible",
                        "warning"
                      );
                      handleImageLibrary();
                      break;
                    case RESULTS.GRANTED:
                      // Already granted - proceed
                      handleImageLibrary();
                      break;
                    case RESULTS.BLOCKED:
                      // Permission was blocked - show settings alert
                      Alert.alert(
                        "Photo library Permission Required",
                        "App needs access to your Photo library for profile. Please go to app settings and grant permission",
                        [
                          { text: "Cancel", style: "cancel" },
                          { text: "Open Settings", onPress: openSettings },
                        ]
                      );
                      break;
                    default:
                      console.log("Unhandled permission status:", result);
                      break;
                  }
                })
                .catch((error) => {
                  console.log("error checking photo library permission", error);
                });
            }
          }
        }}
        onCancelPress={() => setVisible(false)}
        onBackdropPress={() => setVisible(false)}
      />
    </>
  );
};

export default FormImagePicker;
