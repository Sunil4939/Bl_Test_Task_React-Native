import FastImage from "@codegv/react-native-fast-image"
import React from "react"
import { Image, StyleSheet } from "react-native"


const Icons = ({ color, size, style, src, resizeMode }) => {
   
    return color ?
        <Image source={src}
            style={[{ tintColor: color, height: size, width: size }, style]}
            resizeMode={resizeMode || "contain"}
        />
        :
        <FastImage
            style={[{ tintColor: color, height: size, width: size }, style]}
            source={src}
            resizeMode={resizeMode || FastImage.resizeMode.contain}
        />
}


export default Icons