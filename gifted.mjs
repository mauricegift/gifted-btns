// ESM entry point: re-export the CommonJS implementation with named
// exports so both of these work:
//   const { sendButtons } = require('gifted-btns');
//   import { sendButtons } from 'gifted-btns';
import buttons from './gifted.js';

export const sendButtons = buttons.sendButtons;
export const sendInteractiveMessage = buttons.sendInteractiveMessage;
export const getButtonType = buttons.getButtonType;
export const getButtonArgs = buttons.getButtonArgs;
export const InteractiveValidationError = buttons.InteractiveValidationError;
export const validateAuthoringButtons = buttons.validateAuthoringButtons;
export const validateInteractiveMessageContent = buttons.validateInteractiveMessageContent;
export const validateSendButtonsPayload = buttons.validateSendButtonsPayload;
export const validateSendInteractiveMessagePayload = buttons.validateSendInteractiveMessagePayload;
export const pkg = buttons.pkg;
export const getPackageInfo = buttons.getPackageInfo;

export default buttons;
