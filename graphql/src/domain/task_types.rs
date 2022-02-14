use async_graphql::*;
use sqlx::{Pool, Postgres};
#[derive(SimpleObject, sqlx::FromRow)]
pub struct TaskType {
    pub id: i32,
    pub name: String,
}
