use async_graphql::*;

#[derive(SimpleObject)]
pub struct Asset {
    pub id: i32,
    pub name: String,
}
