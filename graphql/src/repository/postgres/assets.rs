use sqlx::{Pool, Postgres};

use crate::dto::assets::AssetData;

pub struct AssetsRepo<'a> {
    pool: &'a Pool<Postgres>,
}

impl<'a> AssetsRepo<'a> {
    pub fn new(pool: &'a Pool<Postgres>) -> AssetsRepo {
        AssetsRepo { pool }
    }

    pub async fn all(&self) -> Vec<AssetData> {
        let assets = sqlx::query_as::<_, AssetData>("SELECT id, name from assets")
            .fetch_all(self.pool)
            .await
            .unwrap();

        assets
    }

    pub async fn find(&self, id: i32) -> AssetData {
        sqlx::query_as::<_, AssetData>("SELECT id, name from assets where id = $1;")
            .bind(id)
            .fetch_one(self.pool)
            .await
            .unwrap()
    }
}
