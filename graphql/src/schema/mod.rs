mod assets;
pub mod mutation_root;
pub mod query_root;
use async_graphql::*;
pub struct MutationRoot;
use query_root::AssetsQuery;
use query_root::TasksQuery;

#[derive(MergedObject, Default)]
pub struct QueryRoot(pub AssetsQuery, pub TasksQuery);
