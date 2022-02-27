use crate::repo;
use async_graphql::*;

#[derive(Default)]
pub struct MutateAssets;

#[Object]
impl MutateAssets {
    async fn asset_add(&self, ctx: &Context<'_>, name: String) -> Result<i32> {
        Ok(repo(ctx).assets().add_asset(&name).await)
    }
}
