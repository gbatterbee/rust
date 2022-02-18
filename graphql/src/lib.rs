use async_graphql::*;
mod domain;
mod schema;
pub use schema::{MutationRoot, QueryRoot};
use sqlx::{Pool, Postgres};

use async_graphql::{EmptySubscription, Schema};
pub type AssetSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;

fn pool<'a>(ctx: &Context<'a>) -> &'a Pool<Postgres> {
    ctx.data::<Pool<Postgres>>().unwrap()
}
