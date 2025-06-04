import React, { useState } from 'react';
import { DatePicker } from 'antd';
import type { Dayjs } from 'dayjs';

const MyDatePicker: React.FC = () => {
  const [date, setDate] = useState<Dayjs | null>(null);

  // Fix: accept string or string[]
  const onChange = (date: Dayjs | null, dateString: string | string[]) => {
    setDate(date);

    if (typeof dateString === 'string') {
      console.log('Selected Date String:', dateString);
    } else {
      // In case it's an array (RangePicker)
      console.log('Date Range:', dateString.join(' to '));
    }
  };

  return (
    <div>
      <DatePicker onChange={onChange} />
      <p>
        Selected Date:{' '}
        {date ? date.format('YYYY-MM-DD') : 'No date selected'}
      </p>
    </div>
  );
};

export default MyDatePicker;
