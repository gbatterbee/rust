use async_graphql::*;
use sqlx::{Pool, Postgres};
pub struct QueryRoot;
pub struct MutationRoot;
pub mod mutation_root;
pub mod query_root;

fn pool<'a>(ctx: &Context<'a>) -> &'a Pool<Postgres> {
    ctx.data::<Pool<Postgres>>().unwrap()
}
