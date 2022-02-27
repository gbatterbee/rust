import React, { useState } from "react";
import MenuButton from "../../../../mobile/buttons/MenuButton";
import Stack from "../../../../mobile/layouts/Stack";
import useAddTask from "../../mutations/useAddTask";
import { default as FormPage } from "../common/FormPage";
import ScheduleForm from "./ScheduleForm";
import TaskForm from "./TaskForm";

const taskSchema = [
  { id: 'assetId', type: 'options', defaultValue: '' },
  { id: 'name', type: 'string', defaultValue: '' },
  { id: 'cost', type: 'money', defaultValue: 0 }
];

const scheduleSchema = [
  { id: 'interval', type: 'options', defaultValue: 0 },
  { id: 'frequency', type: 'money', defaultValue: 1 },
  { id: 'startDate', type: 'date', defaultValue: (new Date()).toISOString().substring(0, 10) }
];

const useForm = (schema: any[]) => {
  // for validation
  // const fieldTypes = schema.reduce(
  //   (acc: any, item: any) => {
  //     const { id, type } = item;
  //     acc[id] = type;
  //     return acc;
  //   }, {}
  // );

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

const AddTask = () => {
  const [taskFormState, updateTaskState] = useForm(taskSchema);
  const updateTaskFormState = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateTaskState(e.currentTarget.id, e.currentTarget.value)
  }

  const [scheduleFormState, updateScheduleState] = useForm(scheduleSchema);
  const updateScheduleFormState = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateScheduleState(e.currentTarget.id, e.currentTarget.value)
    console.log({ id: e.currentTarget.id, value: e.currentTarget.value })
  }

  const [addTask, { data: newTaskId, loading: saving, error }] = useAddTask();
  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // addTask({ newTask: { assetId: assetId, cost: cost, name: name } });
  };

  if (saving) return <>'Submitting...'</>;
  if (error) return <>`Submission error! ${error.message}`</>;

  const [expanded, setExpanded] = useState(0);

  return (
    <FormPage title='Add Task' onSubmit={save}>
      <Stack>
        <>
          <MenuButton onClick={() => setExpanded(0)}>Task</MenuButton>
          {expanded === 0 && <TaskForm formState={taskFormState} onChange={updateTaskFormState} />}
        </>
        <>
          <MenuButton onClick={() => setExpanded(1)}>Schedule</MenuButton>
          {expanded === 1 && <ScheduleForm formState={scheduleFormState} onChange={updateScheduleFormState} />}
        </>
      </Stack >
    </FormPage >
  )
}
export default AddTask;
