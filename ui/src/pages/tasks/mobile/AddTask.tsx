import React, { useState } from "react";
import MenuButton from "../../../mobile/buttons/MenuButton";
import MoneyInput from "../../../mobile/form/MoneyInput";
import OptionsInput from "../../../mobile/form/OptionsInput";
import TextInput from "../../../mobile/form/TextInput";
import Stack from "../../../mobile/layouts/Stack";
import useAddTask from "../mutations/useAddTask";
import useGetAssetList from "../queries/useGetAssetList";
import { default as FormPage } from "./common/FormPage";

const schema = [
  { id: 'assetId', type: 'options', defaultValue: '' },
  { id: 'name', type: 'string', defaultValue: '' },
  { id: 'cost', type: 'money', defaultValue: 0 }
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
  const [addTask, { data: newTaskId, loading, error }] = useAddTask();
  const [{ assetId, cost, name }, updateState] = useForm(schema);
  const { data: { assets } } = useGetAssetList();
  const [expanded, setExpanded] = useState(0);

  if (loading) return <>'Submitting...'</>;
  if (error) return <>`Submission error! ${error.message}`</>;

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({ assetId, cost, name })
    addTask({ newTask: { assetId: assetId, cost: cost, name: name } });
  };



  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    updateState(e.currentTarget.id, e.currentTarget.value)
    console.log({ id: e.currentTarget.id, value: e.currentTarget.value })
  }

  return (
    <FormPage title='Add Task' onSubmit={save}>
      <Stack>
        <div>
          <MenuButton onClick={() => setExpanded(0)}>Task</MenuButton>
          {expanded === 0 && <Stack>
            <OptionsInput id='assetId' label='Asset' options={assets} onChange={onChange} value={assetId} />
            <TextInput id='name' label='Task' onChange={onChange} value={name} />
            <MoneyInput id='cost' label='Cost' onChange={onChange} value={cost} />
          </Stack>}
        </div>
        <div>
          <MenuButton onClick={() => setExpanded(1)}>Schedule</MenuButton>
          {expanded === 1 && <Stack>
            <OptionsInput id='assetId' label='Asset' options={assets} onChange={onChange} value={assetId} />
            <TextInput id='name' label='Task' onChange={onChange} value={name} />
            <MoneyInput id='cost' label='Cost' onChange={onChange} value={cost} />
          </Stack>
          }
        </div>
        <div>
          <MenuButton onClick={() => setExpanded(2)}>Items</MenuButton>
          {expanded === 2 && <Stack>
            <OptionsInput id='assetId' label='Asset' options={assets} onChange={onChange} value={assetId} />
            <TextInput id='name' label='Task' onChange={onChange} value={name} />
            <MoneyInput id='cost' label='Cost' onChange={onChange} value={cost} />
          </Stack>
          }
        </div>
        <div>
          <MenuButton onClick={() => setExpanded(3)}>Documents</MenuButton>
          {expanded === 3 && <Stack>
            <OptionsInput id='assetId' label='Asset' options={assets} onChange={onChange} value={assetId} />
            <TextInput id='name' label='Task' onChange={onChange} value={name} />
            <MoneyInput id='cost' label='Cost' onChange={onChange} value={cost} />
          </Stack>
          }
        </div>
      </Stack >
    </FormPage >
  )
}
