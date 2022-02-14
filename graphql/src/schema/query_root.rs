use crate::domain::assets::Asset;
use crate::schema::{pool, QueryRoot};
use async_graphql::*;

#[Object]
impl QueryRoot {
    async fn assets(&self, ctx: &Context<'_>) -> Result<Vec<Asset>> {
        let assets = sqlx::query_as::<_, Asset>("SELECT id, name from assets")
            .fetch_all(pool(ctx))
            .await
            .unwrap();

        Ok(assets)
    }

    async fn asset(&self, ctx: &Context<'_>, id: i32) -> Result<Asset> {
        let asset = sqlx::query_as::<_, Asset>("SELECT id, name from assets where id = $1;")
            .bind(id)
            .fetch_one(pool(ctx))
            .await
            .unwrap();

        Ok(asset)
    }
}
