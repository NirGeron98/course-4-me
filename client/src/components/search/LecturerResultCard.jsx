import React from 'react';
import LecturerCard from '../common/LecturerCard';

const LecturerResultCard = ({ lecturer, onSelect }) =>
  lecturer ? <LecturerCard lecturer={lecturer} onClick={onSelect} /> : null;

export default LecturerResultCard;
