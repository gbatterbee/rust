use crate::repo;
use crate::schema::types::assets::*;
use async_graphql::*;

#[derive(Default)]
pub struct QueryAssets;

#[Object]
impl QueryAssets {
    async fn assets(&self, ctx: &Context<'_>) -> Result<Vec<Asset>> {
        Ok(repo(ctx)
            .assets()
            .all()
            .await
            .iter()
            .map(|a| Asset {
                id: a.id,
                name: a.name.to_string(),
            })
            .collect())
    }

    async fn asset(&self, ctx: &Context<'_>, id: i32) -> Result<Asset> {
        let asset = repo(ctx).assets().find(id).await;
        Ok(Asset {
            id: asset.id,
            name: asset.name,
        })
    }
}
