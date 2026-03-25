import { FlashList, useRecyclingState } from '@shopify/flash-list'
import { Image } from 'expo-image'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { images, type ReproImage } from './data/images'

const USE_REACT_KEY = false
const USE_MANUAL_THUMBHASH_LAYER = false

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8
  },
  title: {
    fontSize: 18,
    fontWeight: '700'
  },
  subtitle: {
    marginTop: 6,
    color: '#6b7280',
    fontSize: 13,
    lineHeight: 18
  },
  listContent: {
    paddingHorizontal: 4,
    paddingBottom: 24
  },
  cell: {
    flex: 1,
    padding: 4
  },
  card: {
    aspectRatio: 3 / 4,
    overflow: 'hidden',
    borderRadius: 10,
    backgroundColor: '#f3f4f6'
  },
  image: {
    width: '100%',
    height: '100%'
  }
})

function ProductImage({
  item,
  useReactKey,
  useManualThumbhashLayer
}: {
  item: ReproImage
  useReactKey: boolean
  useManualThumbhashLayer: boolean
}) {
  const imageKey = `${item.id}-${item.thumbnailUrl}-${item.thumbhash}`
  const [isReady, setIsReady] = useRecyclingState(false, [imageKey])

  if (useManualThumbhashLayer) {
    return (
      <View style={styles.card}>
        {!isReady ? (
          <Image
            source={{ thumbhash: item.thumbhash }}
            recyclingKey={`${imageKey}-thumbhash`}
            transition={0}
            contentFit="cover"
            style={[styles.image, { position: 'absolute' }]}
          />
        ) : null}
        <Image
          key={useReactKey ? imageKey : undefined}
          source={{ uri: item.thumbnailUrl, cacheKey: item.thumbnailUrl }}
          recyclingKey={imageKey}
          transition={200}
          contentFit="cover"
          cachePolicy="none"
          onDisplay={() => setIsReady(true)}
          onError={() => setIsReady(true)}
          style={styles.image}
        />
      </View>
    )
  }

  return (
    <View style={styles.card}>
      <Image
        key={useReactKey ? imageKey : undefined}
        source={{ uri: item.thumbnailUrl, cacheKey: item.thumbnailUrl }}
        placeholder={{ thumbhash: item.thumbhash }}
        placeholderContentFit="cover"
        recyclingKey={imageKey}
        transition={200}
        contentFit="cover"
        cachePolicy="none"
        style={styles.image}
      />
    </View>
  )
}

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>expo-image FlashList thumbhash repro</Text>
        <Text style={styles.subtitle}>
          Scroll several screens down, then keep scrolling. The baseline repro uses a single
          expo-image with built-in thumbhash placeholder and recyclingKey.
        </Text>
        <Text style={styles.subtitle}>
          USE_REACT_KEY={String(USE_REACT_KEY)} / USE_MANUAL_THUMBHASH_LAYER=
          {String(USE_MANUAL_THUMBHASH_LAYER)}
        </Text>
      </View>
      <FlashList
        data={images}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductImage
              item={item}
              useReactKey={USE_REACT_KEY}
              useManualThumbhashLayer={USE_MANUAL_THUMBHASH_LAYER}
            />
          </View>
        )}
      />
    </View>
  )
}
