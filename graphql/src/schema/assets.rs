use async_graphql::*;
use sqlx::FromRow;

#[derive(SimpleObject, FromRow)]
pub struct Asset {
    pub id: i32,
    pub name: String,
}
