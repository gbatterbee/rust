use crate::domain::assets::Asset;

use async_graphql::*;
use sqlx::{Pool, Postgres};

pub struct QueryRoot;

pub struct MutationRoot;

fn pool<'a>(ctx: &Context<'a>) -> &'a Pool<Postgres> {
    ctx.data::<Pool<Postgres>>().unwrap()
}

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

    async fn task_add(&self, ctx: &Context<'_>, name: String) -> Result<i32> {
        let pool = ctx.data::<Pool<Postgres>>().unwrap();

        let id = sqlx::query_scalar::<_, i32>("insert into assets (name) values($1) RETURNING id;")
            .bind(name)
            .fetch_one(&*pool)
            .await
            .unwrap();

        Ok(id)
    }
}
