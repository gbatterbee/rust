import React from "react";
import DateInput from "../../../../mobile/form/DateInput";
import MoneyInput from "../../../../mobile/form/MoneyInput";
import OptionsInput from "../../../../mobile/form/OptionsInput";
import Stack from "../../../../mobile/layouts/Stack";

export interface TaskFormParams {
  formState: { interval: number, frequency: string, cost: number, startDate: string },
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
}

const intervals = [{ id: -1, name: 'once' }, { id: 0, name: 'weekly' }, { id: 1, name: 'monthly' }, { id: 1, name: 'annually' }];
export default ({ formState, onChange, }: TaskFormParams) => {
  const { interval, frequency, startDate } = formState;
  return (
    <Stack>
      <OptionsInput id='interval' label='Interval' options={intervals} onChange={onChange} value={interval} />
      <MoneyInput id='frequency' label='Frequency' onChange={onChange} value={frequency} />
      <DateInput id='startDate' label='On a specific date' onChange={onChange} value={startDate} />
    </Stack>
  );
}
