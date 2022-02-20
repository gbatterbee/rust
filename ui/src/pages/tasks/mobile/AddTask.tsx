import React, { useState } from "react";
import MenuButton from "../../../mobile/buttons/MenuButton";
import DateInput from "../../../mobile/form/DateInput";
import MoneyInput from "../../../mobile/form/MoneyInput";
import OptionsInput from "../../../mobile/form/OptionsInput";
import TextInput from "../../../mobile/form/TextInput";
import Stack from "../../../mobile/layouts/Stack";
import useAddTask from "../mutations/useAddTask";
import useGetAssetList from "../queries/useGetAssetList";
import { default as FormPage } from "./common/FormPage";

const taskSchema = [
  { id: 'assetId', type: 'options', defaultValue: '' },
  { id: 'name', type: 'string', defaultValue: '' },
  { id: 'cost', type: 'money', defaultValue: 0 }
];

const scheduleSchema = [
  { id: 'interval', type: 'options', defaultValue: '' },
  { id: 'frequency', type: 'money', defaultValue: 1 },
  { id: 'startDate', type: 'string', defaultValue: '' }
];

const useForm = (schema: any[]) => {
  const fieldTypes = schema.reduce(
    (acc: any, item: any) => {
      const { id, type } = item;
      acc[id] = type;
      return acc;
    }, {}
  );

  const initialState = schema.reduce(
    (acc: any, item: any) => {
      const { id, defaultValue } = item;
      acc[id] = defaultValue;

      return acc;
    }, {}
  );

  const [state, setState] = useState(initialState);
  const updateState = (id: number, value: string | number) => {
    //validate first

    const newState = { ...state };
    newState[id] = value;
    setState(newState);
  }
  return [state, updateState];
}

export default () => {
  const [{ assetId, cost, name }, updateTaskState] = useForm(taskSchema);
  const updateTaskFormState = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateTaskState(e.currentTarget.id, e.currentTarget.value)
    console.log({ id: e.currentTarget.id, value: e.currentTarget.value })
  }

  const [{ interval, frequency, startDate }, updateScheduleState] = useForm(taskSchema);
  const updateScheduleFormState = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateScheduleState(e.currentTarget.id, e.currentTarget.value)
    console.log({ id: e.currentTarget.id, value: e.currentTarget.value })
  }

  const [addTask, { data: newTaskId, loading: saving, error }] = useAddTask();
  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({ assetId, cost, name })
    addTask({ newTask: { assetId: assetId, cost: cost, name: name } });
  };

  if (saving) return <>'Submitting...'</>;
  if (error) return <>`Submission error! ${error.message}`</>;

  const { data: { assets } } = useGetAssetList();
  const [expanded, setExpanded] = useState(0);

  return (
    <FormPage title='Add Task' onSubmit={save}>
      <Stack>
        <>
          <MenuButton onClick={() => setExpanded(0)}>Task</MenuButton>
          {expanded === 0 && <Stack>
            <OptionsInput id='assetId' label='Asset' options={assets} onChange={updateTaskFormState} value={assetId} />
            <TextInput id='name' label='Task' onChange={updateTaskFormState} value={name} />
            <MoneyInput id='cost' label='Cost' onChange={updateTaskFormState} value={cost} />
          </Stack>}
        </>
        <>
          <MenuButton onClick={() => setExpanded(1)}>Schedule</MenuButton>
          {expanded === 1 && <Stack>
            <OptionsInput id='interval' label='Interval' options={[{ id: -1, name: 'once' }, { id: 0, name: 'weekly' }, { id: 1, name: 'monthly' }, { id: 1, name: 'annually' }]} onChange={updateScheduleFormState} value={interval} />
            <MoneyInput id='frequency' label='Frequency' onChange={updateScheduleFormState} value={frequency} />
            <DateInput id='startDate' label='On a specific date' onChange={updateScheduleFormState} value={startDate} />
          </Stack>
          }
        </>
      </Stack >
    </FormPage >
  )
}
