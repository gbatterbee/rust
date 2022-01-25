use sqlx::postgres::PgPoolOptions;

#[derive(sqlx::FromRow)]
struct User {
    name: String,
    id: i32,
}

#[tokio::main]
async fn main() -> Result<(), sqlx::Error> {
    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect("postgres://postgres:postgres@db/app")
        .await?;

    let user = sqlx::query_as::<_, User>("SELECT id, name from assets")
        .fetch_one(&pool)
        .await?;
    println!("hi stuff2");
    println!("150 = {}", user.id);
    println!("150 = {}", user.name);

    let users = sqlx::query_as::<_, User>("SELECT id, name from assets")
        .fetch_all(&pool)
        .await?;

    for user in users.iter() {
        println!("{}-{}", user.id, user.name);
    }
    Ok(())
}
