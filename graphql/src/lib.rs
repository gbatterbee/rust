mod domain;
mod schema;
pub use schema::{mutation_root::MutationRoot, query_root::QueryRoot};

use async_graphql::{EmptySubscription, Schema};
pub type AssetSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;
