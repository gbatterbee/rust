import React from "react";
import DateInput from "../../../../mobile/form/DateInput";
import NumberInput from "../../../../mobile/form/NumberInput";
import OptionsInput from "../../../../mobile/form/OptionsInput";
import Stack from "../../../../mobile/layouts/Stack";

export interface TaskFormParams {
  formState: { interval: number, frequency: string, cost: number, startDate: string },
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
}

const intervals = [{ id: 0, name: 'once' }, { id: 1, name: 'weekly' }, { id: 2, name: 'monthly' }, { id: 3, name: 'annually' }];
const ScheduleForm = ({ formState, onChange, }: TaskFormParams) => {
  const { interval, frequency, startDate } = formState;
  return (
    <Stack>
      <NumberInput id='frequency' label='Frequency' onChange={onChange} value={frequency} />
      <OptionsInput id='interval' label='Interval' options={intervals} onChange={onChange} value={interval} />
      <DateInput id='startDate' label='On a specific date' onChange={onChange} value={startDate} />
    </Stack>
  );
}

export default ScheduleForm;
