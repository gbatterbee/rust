use async_graphql::*;

mod query_assets;
mod query_tasks;
use query_assets::QueryAssets;
use query_tasks::QueryTasks;

#[derive(MergedObject, Default)]
pub struct QueryRoot(pub QueryAssets, pub QueryTasks);
