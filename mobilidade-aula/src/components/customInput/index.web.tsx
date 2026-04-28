import { StyleSheet, TextInput } from "react-native";
import { CustomInputProps } from "./types";

export const CustomInputWeb: React.FC<CustomInputProps> = (props) => {
    const { placeholder, value, onChangeText, secureTextEntry, keyboardType } = props;

    return (
        <TextInput
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            style={localStyles.customInput}
        />
    );
}

const localStyles = StyleSheet.create({
    customInput: {
        height: 40,
        borderColor: 'blue',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginVertical: 10,
    },
});