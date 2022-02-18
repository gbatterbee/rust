mod mutate_assets;
mod mutate_tasks;

use async_graphql::*;
use mutate_assets::MutateAssets;
use mutate_tasks::MutateTasks;

#[derive(MergedObject, Default)]
pub struct MutationRoot(pub MutateAssets, pub MutateTasks);
