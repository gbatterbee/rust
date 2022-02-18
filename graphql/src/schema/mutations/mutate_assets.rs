use crate::pool;
use async_graphql::*;

#[derive(Default)]
pub struct MutateAssets;

#[Object]
impl MutateAssets {
    async fn asset_add(&self, ctx: &Context<'_>, name: String) -> Result<i32> {
        let id = sqlx::query_scalar::<_, i32>("insert into assets (name) values($1) RETURNING id;")
            .bind(name)
            .fetch_one(pool(ctx))
            .await
            .unwrap();

        Ok(id)
    }
}
