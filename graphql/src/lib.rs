use async_graphql::*;
mod schema;
use repository::Repository;
pub use schema::mutations::MutationRoot;
pub use schema::queries::QueryRoot;

use async_graphql::{EmptySubscription, Schema};
pub type AssetSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;

mod dto;
pub mod repository;

fn repo<'a>(ctx: &Context<'a>) -> &'a Repository {
    ctx.data::<Repository>().unwrap()
}
