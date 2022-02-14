mod domain;
mod schema;
pub use schema::{MutationRoot, QueryRoot};

use async_graphql::{EmptySubscription, Schema};
pub type AssetSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;
