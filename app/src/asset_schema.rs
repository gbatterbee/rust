use async_graphql::*;

#[derive(SimpleObject)]
pub struct Asset<'a> {
    pub id: i32,
    pub name: &'a str,
}

pub struct QueryRoot;

#[Object]
impl QueryRoot {
    // async fn assets(&self) -> Vec<&Asset> {
    //     [Asset {
    //         id: 1,
    //         name: "test",
    //     }]
    // }

    async fn assets<'a>(&self) -> Result<Asset<'a>> {
        Ok(Asset {
            id: 1,
            name: "test",
        })
    }
}

pub type AssetSchema = Schema<QueryRoot, EmptyMutation, EmptySubscription>;
