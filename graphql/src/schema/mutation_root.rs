use async_graphql::*;

use crate::pool;
use crate::schema::MutationRoot;

#[Object]
impl MutationRoot {
    async fn asset_add(&self, ctx: &Context<'_>, name: String) -> Result<i32> {
        let id = sqlx::query_scalar::<_, i32>("insert into assets (name) values($1) RETURNING id;")
            .bind(name)
            .fetch_one(pool(ctx))
            .await
            .unwrap();

        Ok(id)
    }

    async fn task_add(
        &self,
        ctx: &Context<'_>,
        asset_id: i32,
        name: String,
        cost: i32,
    ) -> Result<i32> {
        let id = sqlx::query_scalar::<_, i32>("insert into tasks (name) values($1) RETURNING id;")
            .bind(name)
            .fetch_one(pool(ctx))
            .await
            .unwrap();

        Ok(id)
    }
}
