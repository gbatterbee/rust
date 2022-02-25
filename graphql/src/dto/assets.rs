use sqlx::FromRow;

#[derive(FromRow)]
pub struct AssetData {
    pub id: i32,
    pub name: String,
}
