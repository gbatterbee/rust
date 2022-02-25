use async_graphql::*;
mod schema;
use repository::Repository;
pub use schema::mutations::MutationRoot;
pub use schema::queries::QueryRoot;
use sqlx::{Pool, Postgres};

use async_graphql::{EmptySubscription, Schema};
pub type AssetSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;

mod dto;
pub mod repository;

fn pool<'a>(ctx: &Context<'a>) -> &'a Pool<Postgres> {
    ctx.data::<Pool<Postgres>>().unwrap()
}

fn repo<'a>(ctx: &Context<'a>) -> &'a Repository {
    ctx.data::<Repository>().unwrap()
}
