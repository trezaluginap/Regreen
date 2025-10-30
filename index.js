/**
 * @format
 */

import 'react-native-gesture-handler'; // Harus diimpor di bagian paling atas file
import {AppRegistry} from 'react-native';
import App from './App.js';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
