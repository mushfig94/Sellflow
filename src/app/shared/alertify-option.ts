import {AlertifyMessageTypeEnum, AlertifyPositionEnum} from './alertify.enum';

export class AlertifyOption {
  messageType?: AlertifyMessageTypeEnum = AlertifyMessageTypeEnum.Message;
  position?: AlertifyPositionEnum = AlertifyPositionEnum.TopRight;
  delayTimeAsSecond?: number;
}
