use async_graphql::*;
use sqlx::{Pool, Postgres};

#[derive(SimpleObject, sqlx::FromRow)]
pub struct Asset {
    pub id: i32,
    pub name: String,
}

pub struct QueryRoot;

#[Object]
impl QueryRoot {
    async fn assets(&self, ctx: &Context<'_>) -> Result<Vec<Asset>> {
        let pool = ctx.data::<Pool<Postgres>>().unwrap();

        let assets = sqlx::query_as::<_, Asset>("SELECT id, name from assets")
            .fetch_all(&*pool)
            .await
            .unwrap();

        Ok(assets)
    }

    async fn asset(&self, ctx: &Context<'_>, id: i32) -> Result<Asset> {
        let pool = ctx.data::<Pool<Postgres>>().unwrap();

        let asset = sqlx::query_as::<_, Asset>("SELECT id, name from assets where id = $1;")
            .bind(id)
            .fetch_one(&*pool)
            .await
            .unwrap();

        Ok(asset)
    }
}

pub struct MutationRoot;

#[Object]
impl MutationRoot {
    async fn asset_add(&self, ctx: &Context<'_>, name: String) -> Result<i32> {
        let pool = ctx.data::<Pool<Postgres>>().unwrap();

        let id = sqlx::query_scalar::<_, i32>("insert into assets (name) values($1) RETURNING id;")
            .bind(name)
            .fetch_one(&*pool)
            .await
            .unwrap();

        Ok(id)
    }

    async fn assets_add(&self, ctx: &Context<'_>, name: String) -> Result<i32> {
        let pool = ctx.data::<Pool<Postgres>>().unwrap();

        let id = sqlx::query_scalar::<_, i32>("insert into assets (name) values($1) RETURNING id;")
            .bind(name)
            .fetch_one(&*pool)
            .await
            .unwrap();

        Ok(id)
    }
}

pub type AssetSchema = Schema<QueryRoot, MutationRoot, EmptySubscription>;
