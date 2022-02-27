import React from "react";
import NumberInput from "../../../../mobile/form/NumberInput";
import OptionsInput from "../../../../mobile/form/OptionsInput";
import TextInput from "../../../../mobile/form/TextInput";
import Stack from "../../../../mobile/layouts/Stack";
import useGetAssetList from "../../queries/useGetAssetList";

export interface TaskFormParams {
  formState: { assetId: number, name: string, cost: number },
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
}

const TaskForm = ({ formState, onChange, }: TaskFormParams) => {
  const { data: { assets } } = useGetAssetList();
  const { assetId, name, cost } = formState;
  return (
    <Stack>
      <OptionsInput id='assetId' label='Asset' options={assets} onChange={onChange} value={assetId} />
      <TextInput id='name' label='Task' onChange={onChange} value={name} />
      <NumberInput id='cost' label='Cost' onChange={onChange} value={cost.toString()} />
    </Stack>
  );
}

export default TaskForm;
