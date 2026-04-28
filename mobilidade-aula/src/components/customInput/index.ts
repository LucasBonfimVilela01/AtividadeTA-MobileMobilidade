import {Platform} from 'react-native';
import {CustomInputProps} from './types';

import {CustomInputAndroid} from './index.android';
import {CustomInputWeb} from './index.web';

export {CustomInputImplementation as CustomInput};
export * from './types';

const CustomInputImplementation = Platform.select({
  android: CustomInputAndroid,
    web: CustomInputWeb,
    default: CustomInputWeb
}) as React.FC<CustomInputProps>;