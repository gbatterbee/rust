mod query_assets;
mod query_tasks;

use crate::schema::queries::{query_assets::QueryAssets, query_tasks::QueryTasks};
use async_graphql::*;
#[derive(MergedObject, Default)]
pub struct QueryRoot(pub QueryAssets, pub QueryTasks);
