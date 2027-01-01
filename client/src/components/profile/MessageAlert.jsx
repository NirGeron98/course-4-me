import React from 'react';
import Alert from '../common/Alert';

const MessageAlert = ({ message }) =>
  message.text ? (
    <Alert type={message.type === 'success' ? 'success' : 'error'} message={message.text} className="mb-6" />
  ) : null;

export default MessageAlert;
