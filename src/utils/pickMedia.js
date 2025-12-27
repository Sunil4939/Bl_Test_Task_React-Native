import { PermissionsAndroid, Platform, Alert } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { PERMISSIONS, request, check, RESULTS } from 'react-native-permissions';

const pickMedia = async (res, type) => {
    const option = {
        width: 400,
        height: 400,
        cropping: true,
        compressImageQuality: 0.7,
        includeBase64: false,
        mediaType: 'photo',
    };

    const handleIOSCameraPermission = async () => {
        const result = await check(PERMISSIONS.IOS.CAMERA);
        if (result === RESULTS.GRANTED) {
            return true;
        } else if (result === RESULTS.DENIED) {
            const req = await request(PERMISSIONS.IOS.CAMERA);
            return req === RESULTS.GRANTED;
        } else {
            Alert.alert('Permission Required', 'Please enable camera permission from settings.');
            return false;
        }
    };

    const requestPhotoPermission = async () => {
        if (Platform.OS === 'android') {
            const result = await request(PERMISSIONS.ANDROID.READ_MEDIA_IMAGES || PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
            return result === RESULTS.GRANTED;
        } else {
            const result = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
            return result === RESULTS.GRANTED;
        }
    };

    const requestCameraPermission = async () => {
        if (Platform.OS === 'ios') {
            return await handleIOSCameraPermission();
        } else {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CAMERA,
                    {
                        title: 'Camera Permission',
                        message: 'App needs access to your camera to take photos.',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn('Camera permission error:', err);
                return false;
            }
        }
    };

    const openCamera = async () => {
        try {
            const image = await ImagePicker.openCamera(option);
            const data = {
                uri: image.path,
                type: 'image/jpeg',
                name: `${Date.now()}_image.jpeg`,
            };
            res && res(data);
        } catch (error) {
            console.log('Camera open error:', error);
        }
    };

    const openGallery = async () => {
        try {
            const image = await ImagePicker.openPicker(option);
            const data = {
                uri: image.path,
                type: 'image/jpeg',
                name: `${Date.now()}_image.jpeg`,
            };
            res && res(data);
        } catch (error) {
            console.log('Gallery open error:', error);
        }
    };

    if (type === 'camera') {
        const hasPermission = await requestCameraPermission();
        if (hasPermission) {
            await openCamera();
        }
    } else {
        const hasPermission = await requestPhotoPermission();
        if (hasPermission) {
            await openGallery();
        }
    }
};

export default pickMedia;
